// Follow-me lights: the walking logic, shared by every box.
// Distances are millimetres from the radar. x is sideways, y is down the hall.
#pragma once
#include <cmath>
#include <cstdint>
#include <algorithm>

namespace followme {

static const int MAX_LEDS = 300;
static const float MM_PER_LED = 16.6667f;  // 60 LEDs per metre

struct Settings {
  int leds = 230;
  float hall_mm = 4950;     // ignore anyone farther than this...
  float notice_mm = 7600;   // ...unless they are walking in, then react from here
  float lead_mm = 1350;     // keep the glow this far ahead of someone walking in
  float glow_leds = 25;     // glow reaches this many LEDs each side
  float hold_ms = 1200;     // stay lit this long if the radar loses you
  // Sides of the hall: lo0 + lo1*y <= x <= hi0 + hi1*y
  float lo0 = -1000, lo1 = 0, hi0 = 1000, hi1 = 0;
};

class Walker {
 public:
  float buf[MAX_LEDS];

  // Works out how bright each LED should be. Returns true if anything is lit.
  bool update(const Settings &s, const float *xs, const float *ys, bool active, uint32_t now) {
    const int n = std::max(1, std::min(s.leds, MAX_LEDS));
    const float pool = std::max(2.0f, s.glow_leds);
    for (int i = 0; i < MAX_LEDS; i++) buf[i] = 0.0f;
    float nearest = -1;
    const bool inbound = g_in_ != 0 && now - g_in_ < 900;

    for (int t = 0; t < 3; t++) {
      float y = ys[t], x = xs[t];
      bool real = active && !std::isnan(y) && !std::isnan(x) && fabsf(y) > 100.0f;
      y = fabsf(y);
      if (!real) avg_[t] = -1;
      else if (avg_[t] < 0) avg_[t] = y;
      else avg_[t] += (y - avg_[t]) * 0.03f;
      float mv = real ? y - avg_[t] : 0.0f;  // minus = walking in toward the box
      bool coming = inbound || mv < -40.0f;
      bool valid = real && y <= (coming ? s.notice_mm : s.hall_mm) &&
                   x >= s.lo0 + s.lo1 * y && x <= s.hi0 + s.hi1 * y;
      if (valid) {
        seen_[t] = now;
        if (nearest < 0 || y < nearest) nearest = y;
        if (pos_[t] < 0) pos_[t] = y;
        else pos_[t] += (y - pos_[t]) * 0.25f;
        lvl_[t] = std::min(1.0f, lvl_[t] + 0.08f);
      } else if (now - seen_[t] > (uint32_t) s.hold_ms) {
        lvl_[t] = std::max(0.0f, lvl_[t] - 0.02f);
      }
      if (lvl_[t] <= 0.0f) { pos_[t] = -1; continue; }
      float c = std::min(pos_[t] / MM_PER_LED, (float) (n - 1));
      for (int i = std::max(0, (int) (c - pool) - 1); i <= std::min(n - 1, (int) (c + pool) + 1); i++) {
        float d = fabsf(i - c) / pool;
        if (d < 1.0f) buf[i] = std::max(buf[i], (1.0f - d * d) * lvl_[t] * (1.0f - g_w_));
      }
    }

    // Walking in: the radar reads late and can stick for a second or two, so
    // keep the glow moving at walking speed, ahead of the reading.
    if (nearest >= 0) {
      g_seen_ = now;
      if (g_avg_ < 0) { g_avg_ = nearest; g_low_ = nearest; g_drop_ = now; g_mv_ = 0; }
      g_avg_ += (nearest - g_avg_) * 0.03f;
      g_avg_ = std::min(g_avg_, nearest + 700.0f);
      float mv = nearest - g_avg_;
      if (nearest < g_low_ - 25.0f) { g_low_ = nearest; g_drop_ = now; }
      if (nearest > g_low_ + 200.0f) { g_in_ = 0; g_low_ = nearest; g_drop_ = now; }  // turned around
      else if (mv < -40.0f) { g_in_ = now; g_mv_ += (std::max(mv, -450.0f) - g_mv_) * 0.1f; }
    } else if (now - g_seen_ > (uint32_t) s.hold_ms) {
      g_avg_ = -1; g_in_ = 0;
    }
    if (g_in_ != 0 && now - g_in_ < 900 && g_avg_ >= 0) {
      float still = now - g_drop_ > 150 ? (float) (now - g_drop_ - 150) : 0.0f;
      float coast = std::min(800.0f, still * (-g_mv_ / 530.0f));
      float ramp = std::min(1.0f, -g_mv_ / 200.0f);
      float goal = std::max(0.0f, g_low_ - s.lead_mm * ramp + g_mv_ - coast);
      if (g_pos_ < 0 || g_w_ <= 0.0f) g_pos_ = goal;
      else g_pos_ += (goal - g_pos_) * 0.12f;
      g_w_ = std::min(1.0f, g_w_ + 0.2f);
    } else {
      g_w_ = std::max(0.0f, g_w_ - 0.04f);
    }
    if (g_w_ > 0.0f && g_pos_ >= 0) {
      float c = std::min(g_pos_ / MM_PER_LED, (float) (n - 1));
      for (int i = std::max(0, (int) (c - pool) - 1); i <= std::min(n - 1, (int) (c + pool) + 1); i++) {
        float d = fabsf(i - c) / pool;
        if (d < 1.0f) buf[i] = std::min(1.0f, buf[i] + (1.0f - d * d) * g_w_);
      }
    }
    for (int i = 0; i < n; i++) if (buf[i] > 0.0f) return true;
    return false;
  }

 private:
  float pos_[3] = {-1, -1, -1}, lvl_[3] = {0, 0, 0}, avg_[3] = {-1, -1, -1};
  uint32_t seen_[3] = {0, 0, 0};
  float g_avg_ = -1, g_mv_ = 0, g_low_ = 0, g_pos_ = -1, g_w_ = 0;
  uint32_t g_in_ = 0, g_drop_ = 0, g_seen_ = 0;
};

// Learns where the hall is from one walk down the middle and back.
class Learner {
 public:
  bool on = false;
  int n = 0;
  uint32_t start_ms = 0;
  void start(uint32_t now) { on = true; n = 0; start_ms = now; }
  void add(const float *xs, const float *ys, float max_y) {
    int best = -1;
    for (int t = 0; t < 3; t++)
      if (!std::isnan(xs[t]) && !std::isnan(ys[t]) && fabsf(ys[t]) > 600 && fabsf(ys[t]) <= max_y &&
          (best < 0 || fabsf(ys[t]) < fabsf(ys[best]))) best = t;
    if (best < 0 || n >= CAP) return;
    x_[n] = xs[best]; y_[n] = fabsf(ys[best]); n++;
  }
  // Fits x = centre + skew*y. False if it did not see a long enough walk.
  bool finish(float &centre, float &skew) {
    on = false;
    float c = 0, b = 0;
    for (int pass = 0; pass < 4; pass++) {
      double sx = 0, sy = 0, sxy = 0, syy = 0, lo = 1e9, hi = -1e9; int k = 0;
      float lim = pass == 0 ? 1e9f : pass == 1 ? 700.0f : 400.0f;   // drop reflections off the walls
      for (int i = 0; i < n; i++) {
        if (fabsf(x_[i] - c - b * y_[i]) > lim) continue;
        k++; sx += x_[i]; sy += y_[i]; sxy += (double) x_[i] * y_[i]; syy += (double) y_[i] * y_[i];
        lo = std::min(lo, (double) y_[i]); hi = std::max(hi, (double) y_[i]);
      }
      double den = k * syy - sy * sy;
      if (k < 40 || hi - lo < 1500 || den <= 0) return false;
      b = (k * sxy - sx * sy) / den; c = (sx - b * sy) / k;
    }
    if (fabsf(b) > 0.8f || fabsf(c) > 1500) return false;
    centre = c; skew = b;
    return true;
  }
 private:
  static const int CAP = 450;
  float x_[CAP], y_[CAP];
};

inline void set_sides(Settings &s, bool learned, float centre, float skew, float width_mm) {
  if (!learned) { s.lo0 = -1000; s.hi0 = 1000; s.lo1 = s.hi1 = 0; return; }
  float half = width_mm / 2 + 125;   // a little spare for the radar's error,
  s.lo0 = centre - half; s.hi0 = centre + half;
  s.lo1 = skew - 0.12f;  s.hi1 = skew + 0.12f;   // which grows with distance
}

}  // namespace followme

inline followme::Walker fm_walker;
inline followme::Learner fm_learner;
inline followme::Settings fm_set;
