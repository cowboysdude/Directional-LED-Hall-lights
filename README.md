# Follow Me Lights

Walk down a dark hall and a soft pool of light follows you along the baseboard. A radar sensor on the end wall sees where you are, from either direction, and lights only the part of the LED strip near you.

**It works by itself. No Home Assistant, no internet, no app.** You set it up once from your phone. Use Home Assistant? [There's a version for that too.](#home-assistant-version) Have a MagicMirror? [See and control the lights on it.](#magicmirror)

![Lights following a person down the hall](pictures/lights-following-you.gif)

| The case | In the hall |
| --- | --- |
| ![Finished case](pictures/finished-case.jpg) | ![In the hall](pictures/in-the-hall.jpg) |

*The pictures and videos are computer drawings of the design. The case shows green where yours will be black.*

- **Hall size:** up to 16 ft of strip, in a straight hall up to about 20 ft long. One case covers one hall.
- **Only in the dark:** a light sensor keeps the lights off when the hall is bright.
- **Your settings:** color, brightness, glow size, how far ahead of you it lights, and how long it stays on.

> [!IMPORTANT]
> **Treat this as a first version.** The radar follow-me design runs in the author's own hall with Home Assistant. This standalone program builds, but hasn't been run on a real board yet, and the wall case hasn't been fully test-fitted. Test on the bench before it goes on a wall.

> [!WARNING]
> Unplug the 12V power any time you touch the wiring.

## Contents

1. [What's in this repo](#whats-in-this-repo)
2. [Parts list](#parts-list)
3. [Order the circuit board](#order-the-circuit-board)
4. [Print the case](#print-the-case)
5. [Solder the board](#solder-the-board)
6. [Wire the light sensor](#wire-the-light-sensor)
7. [Load the program](#load-the-program)
8. [Put it together](#put-it-together)
9. [Screw hole template](#screw-hole-template)
10. [Where to put it](#where-to-put-it)
11. [Run the strip](#run-the-strip)
12. [Set it up from your phone](#set-it-up-from-your-phone)
13. [Get it working right](#get-it-working-right)
14. [Limits and known issues](#limits-and-known-issues)
15. [If something isn't right](#if-something-isnt-right)
16. [Home Assistant version](#home-assistant-version)
17. [MagicMirror](#magicmirror)

## What's in this repo

| Folder | What's in it |
| --- | --- |
| [Follow-Me-Lights-Build-Guide.pdf](Follow-Me-Lights-Build-Guide.pdf) | This whole guide, ready to print |
| [screw-hole-template.png](screw-hole-template.png) | Full-size paper template for the wall screws, upright and sideways ([PDF](screw-hole-template.pdf)) |
| [print-files](print-files) | The case, as STL and as ready-to-slice 3MF projects |
| [circuit-board](circuit-board) | Gerber files to order the board, the KiCad board file, and the parts map |
| [program](program) | `.factory.bin` for the first load, `.ota.bin` for later updates |
| [videos](videos) | [Tour of the case](videos/1-tour-of-the-case.mp4), [putting it together](videos/2-put-it-together.mp4), [the setup page](videos/3-using-the-setup-page.mp4), [how it works](videos/4-lights-following-you.mp4) |
| [pictures](pictures) | Every picture in this guide |
| [home-assistant](home-assistant) | The Home Assistant version of the program, and an only-when-dark automation |
| [magicmirror](magicmirror) | The MMM-FollowMe module for MagicMirror, the programs that go with it, and step-by-step instructions |
| [source](source) | ESPHome program, setup page, and the editable case (STEP) |

You need a soldering iron, a multimeter, a 3D printer, and a computer with Chrome or Edge.

## Parts list

Prices are what the listings showed in late December 2026. Check price and stock before you order.

### Main parts

| Part | Qty | Where | Price seen |
| --- | --- | --- | --- |
| **Follow Me Lights circuit board.** See [Order the circuit board](#order-the-circuit-board) | 1 | [PCBWay](https://www.pcbway.com/orderonline.aspx), 5 boards minimum | see page |
| ESP32-DevKitC-32E (38 pins, two rows 1 in apart) | 1 | [Mouser](https://www.mouser.com/en/ProductDetail/Espressif-Systems/ESP32-DevKitC-32E?qs=GedFDFLaBXFpgD0kAZWDrQ%3D%3D) | about $10 |
| HLK-LD2450 radar. Pick **With Cable** | 1 | [eBay](https://www.ebay.com/itm/277693248114) | $10.28 |
| Light sensor, Adafruit 4162 (VEML7700). Get the 1 in long board with a plug on each end | 1 | [Adafruit](https://www.adafruit.com/product/4162) | $4.95 |
| WS2815 12V LED strip. Pick **5M 60LEDs/M** and **IP30** | 1 | [BTF-Lighting](https://www.btf-lighting.com/products/ws2815-rgb-addressable-led-strip-dc12v) | $41.99 |
| 12V 5A power supply, UL listed, 5.5 x 2.1 mm plug | 1 | [Walmart](https://www.walmart.com/ip/UL-listed-12v-5A-60w-class-2-power-supply/226519551) | $21.99 |
| Power jack adapter, female, 5.5 x 2.1 mm, with two screw terminals | 1 | [SparkFun](https://www.sparkfun.com/dc-barrel-jack-adapter-female.html) | $3.75 |
| Mini (ATM) inline fuse holder, 16 to 20 gauge. Full-size holders are too big for the case | 1 | [Walmart, 10 pack](https://www.walmart.com/ip/10-Pack-16-AWG-Inline-Mini-Blade-Fuse-Holders-for-ATM-APM-Fuses-OFC-Copper-Wire-with-Protective-Cap-for-Automotive-Car-Truck-Boat-RV/20786114335) | $12.99 |
| 5 amp mini (ATM) fuse. The holders don't come with fuses | 1 | Any auto parts store | |
| Aluminum channel with milky cover, 6 pack of 3.3 ft | 1 | [Walmart](https://www.walmart.com/ip/Muzata-6-Pack-3-3ft-1Meter-U-Shape-LED-Aluminum-Channel-System-Cover-End-Caps-Mounting-Clips-Profile-Under-Cabinet-Strip-Light-Installations-U1SW-WW/566761079) | $28.99 |
| 18 gauge 4-wire cable, sold by the foot | 5 ft | [Super Bright LEDs](https://www.superbrightleds.com/pvc-jacketed-18-gauge-wire-four-conductor-power-wire-18-awg-4-wire) | see page |

**LED strip.** Get WS2815, 12 volt, 60 lights per meter, IP30. It has four wires: GND, BI, DI and +12V.
- Don't get a 5 volt strip. 12 volts will burn it out.
- Don't get plain RGB or white strip with no DI wire. It can't follow you.
- Don't get IP65 or IP67. The waterproof coating makes it thicker, and it may not fit the track.

**Power supply.** One 12 volt DC, 5 amp (60 watt) supply for each case, UL listed, with a 5.5 x 2.1 mm plug that's positive in the center. It runs any length up to the full 300 lights, because only the part of the strip near you is lit. Never use a 5, 19 or 24 volt supply.

**Count your lights.** Measure from the case wall to where the strip will stop. Multiply the feet by 18.3 and drop the fraction.

| Strip length | Lights | 3.3 ft track pieces |
| --- | --- | --- |
| 6 ft | 109 | 2 |
| 8 ft | 146 | 3 |
| 10 ft | 183 | 4 |
| 12 ft | 219 | 4 |
| 14 ft | 256 | 5 |
| 16 ft | 292 | 5 |
| 16 ft 4 in (full roll) | 300, the most it can run | 5 |

**Track.** Get U-shaped aluminum track with a milky white cover, at least 1/2 in wide inside. The strip is about 3/8 in wide. The track above is only about 1/4 in deep, so you'll still see faint dots. For a smoother glow, buy deeper track.

### Parts that solder to the board

| Spot on the board | Part | Qty | Mouser number |
| --- | --- | --- | --- |
| PS1 | 5V regulator, RECOM R-78E5.0-1.0 | 1 | [919-R-78E5.0-1.0](https://www.mouser.com/en/ProductDetail/RECOM-Power/R-78E5.0-1.0?qs=T0XSgvH75d4EsZCU9I5HVA%3D%3D) |
| J1 | 2-screw terminal, Phoenix 1729128 | 1 | [651-1729128](https://www.mouser.com/ProductDetail/Phoenix-Contact/1729128?qs=GFUSqQMLmmnCBVBY3dts9w%3D%3D) |
| J2 | 4-screw terminal, Phoenix 1729144 | 1 | [651-1729144](https://www.mouser.com/ProductDetail/Phoenix-Contact/1729144?qs=GFUSqQMLmmlMVG2JxNOUXQ%3D%3D) |
| C2 | 1000 µF 25V capacitor, Panasonic ECA-1EM102 | 1 | [667-ECA-1EM102](https://www.mouser.com/en/ProductDetail/Panasonic-Industry/ECA-1EM102?qs=V3TIYibAGd7TbQGM9r6DGg%3D%3D) |
| ESP32 | Female header strips, 36 pin, 5 pack. Cut one 19-pin piece from each of two strips | 1 pack | [485-598](https://www.mouser.com/ProductDetail/Adafruit/598?qs=GURawfaeGuCh5x%252Blg4rDWA%3D%3D) |
| U1 | SN74AHCT125N chip, 14-pin DIP. It must say **AHCT** | 1 | [595-SN74AHCT125N](https://www.mouser.com/en/ProductDetail/Texas-Instruments/SN74AHCT125N?qs=1wQRf3HkBjyxwrHMwAiMfw%3D%3D) |
| U1 | 14-pin DIP socket, 0.3 in wide | 1 | 649-DILB14P-223TLF |
| C3, C4 | 22 µF 35V capacitor, 0.2 in wide, legs 0.08 in apart | 2 | [667-ECA-1VM220](https://www.mouser.com/ProductDetail/Panasonic/ECA-1VM220?qs=TMd%2FqrwkF8hR4UNBh4dCIw%3D%3D) |
| C1 | 0.1 µF ceramic capacitor, legs 0.2 in apart | 1 | 594-K104K15X7RF53H5 |
| D1 | 1N5819 diode | 1 | 863-1N5819G |
| R1 | 330 ohm 1/4 watt resistor | 1 | 603-MFR-25FBF52-330R |
| J3 | Male header strip, 0.1 in, 10 pack. You need 4 pins | 1 pack | [485-392](https://www.mouser.com/ProductDetail/Adafruit/392?qs=GURawfaeGuBPkJS%2B96amuQ%3D%3D) |

All of these come from Mouser, so it's one order. Where there's no link, type the number into Mouser's search box.

### From the hardware store

- 4 M3 x 8 mm pan-head screws (board) and 1 M3 x 10 mm flat-head screw (cover)
- 2 #6 pan-head wall screws and 1 #6 flat-head wall screw, each with an anchor
- 3 small zip ties, 1/8 in wide or less, and electrical tape
- 1 ft each of red and black 18 gauge wire, for the jack and fuse
- 4 ft of thin hookup wire, 24 to 28 gauge, for the light sensor
- White PLA and black PLA for the case
- Optional: a little clear PETG for the lens (the clear dot). Recommended, to help keep dirt and dust out
- A micro-USB **data** cable. Charge-only cables won't work

### Tools

- 3D printer. A one-color printer works too, see [Print the case](#print-the-case)
- Soldering iron and solder
- Multimeter
- Drill, screwdrivers, tape measure and a level
- Wire cutters and strippers
- Hacksaw, to cut the track
- Super glue, to hold the clear dot on, and for a bar if it's loose
- A paper printer, for the screw hole template
- A computer with Chrome or Edge

## Order the circuit board

Upload [hallway-follow-me-gerbers.zip](circuit-board/hallway-follow-me-gerbers.zip) to [PCBWay's quote page](https://www.pcbway.com/orderonline.aspx). The smallest order is 5 boards, and one build uses one. The same files are unzipped in [circuit-board/gerbers](circuit-board/gerbers).

| Setting | Choose |
| --- | --- |
| Size | 82 x 70 mm (it reads this from the file) |
| Layers | 2 |
| Quantity | 5 |
| Thickness | 1.6 mm |
| Copper | 1 oz |
| Surface finish | HASL lead-free |
| Color | Any |
| Assembly | None |

The board is printed "Hallway Follow-Me v1.0", the project's first name. It's the right board.

## Print the case

**Measure first.** Your power jack can be up to 9/16 x 1/2 x 1 7/16 in, and your fuse holder up to 11/16 x 3/8 x 1 9/16 in. If yours is bigger, change the case before you print.

The finished case is 3.1 in wide, 1.9 in deep and 6.9 in tall. One set of parts hangs either way, upright or sideways.

| 3MF project | STL files | Color | How it prints |
| --- | --- | --- | --- |
| `1-wall-base-and-bars-black-PLA` | `wall-base`, `radar-bar-short`, `light-sensor-bar-long` | Black PLA | Flat, no supports |
| `2-front-white-and-black-PLA` | `front-white`, `front-black-panel` | White PLA with the black panel built in | Face down, no supports |
| `3-clear-dot-clear-PETG` | `clear-dot` (optional) | Clear PETG | Flat, no supports |

- **Using the STLs for the front:** load `front-white` and `front-black-panel` together as one object with two parts, so they stay lined up. Give each its color.
- **The clear dot is optional.** This little lens is there for looks, and it's recommended because it helps keep dirt and dust out. The lights work without it. If you leave it out, leave the hole open, because the light sensor looks out through it.
- **Only have a one-color printer?** Print `front-one-color` instead. It's the whole front in one piece, face down, no supports. If you want the clear dot, switch to clear filament and print it by itself.
- **What I used:** I printed my case on a Creality Hi with the multiple filament option.
- **Using the 3MF files:** they were made for Creality Print. Set color 1 to white PLA, 2 to black PLA and 3 to clear PETG before you open one.
- Pick any colors you like. If you print the dot, it has to be clear. The front's two colors have to be the same plastic.
- **No metallic, metal-filled or carbon-fiber filament for the front.** The radar can't see through it.
- Settings: 3 walls and 20% infill for the case, 4 walls and 60% for the bars. For the front, 0.2 mm layers for the first 1 mm, then 0.12 mm.
- Clean the plate first. The front takes on the plate's finish.

## Solder the board

Go from shortest part to tallest so the board sits flat.

![Where each part goes on the board](circuit-board/board-parts-map.png)

1. R1 (330 ohm). Either way around.
2. D1 (1N5819). The silver band goes to the square pad.
3. Socket for U1. The notch points to the antenna end. Leave the chip out for now.
4. C1 (0.1 µF). Either way around.
5. J3, 4 male pins for the radar.
6. The two 19-pin sockets. Plug the ESP32 into them while you solder so they stay straight, then unplug it.
7. C3 and C4 (22 µF). The long leg goes in the square pad.
8. PS1, the regulator. Line it up with the outline on the board. Pin 1 goes in the square pad.
9. J1 (the 2-screw terminal) and J2 (the 4-screw terminal). The wire openings face the edge of the board.
10. C2 (1000 µF). The long leg goes in the square pad.

### All the wiring

![All the wiring](pictures/all-the-wiring.png)

## Wire the light sensor

The light sensor solders to the **back** of the board, onto the bottoms of the ESP32 socket pins. Cut four wires 10 in long.

![Light sensor wires on the back of the board](pictures/light-sensor-wires.png)

| Light sensor | Board, back side | Which hole |
| --- | --- | --- |
| VIN | 3V3 | Hole 1 from the antenna end, 3V3 row |
| GND | GND | Hole 1 from the antenna end, other row |
| SCL | IO22 | Hole 3, same row as GND |
| SDA | IO21 | Hole 6, same row as GND |

Leave the sensor's 3Vo hole empty. Tape the wires flat to the board.

## Load the program

Do this with the ESP32 **out of the board**, using Chrome or Edge on a computer.

1. Plug the ESP32 into the computer with the micro-USB data cable.
2. Go to [web.esphome.io](https://web.esphome.io/) and press **Connect**.
3. Pick the port that says CP2102 or USB to UART.
4. Press **Install**, choose [hallway-standalone.factory.bin](program/hallway-standalone.factory.bin), and start it. Let it reach 100%.
5. Unplug the USB cable.

If it can't connect, hold the BOOT button on the ESP32 while it says it's connecting, and let go when it starts writing.

If the web page still won't do it, install Python and run these two commands from the folder the file is in:

```
python -m pip install esptool
python -m esptool --chip esp32 --baud 115200 write-flash 0x0 hallway-standalone.factory.bin
```

## Put it together

[Watch the video](videos/2-put-it-together.mp4). Have the board soldered, the four light sensor wires on the back of it, and the program loaded. Leave the ESP32 and the U1 chip out of the board until step 6.

| Step | Picture |
| --- | --- |
| **1. Lay out the parts**<br>Wall base, front cover, the clear dot (optional) and the two bars: the short one holds the radar, the long one holds the light sensor. | <img src="pictures/step-01.jpg" alt="Step 1" width="380"> |
| **2. Start three zip ties**<br>Lay the wall base flat side down. Push each tie down one slot, along the groove on the back and up the other slot. Leave all three loose. You can't reach the back once it's on the wall. | <img src="pictures/step-02.jpg" alt="Step 2" width="380"> |
| **3. Screw the board to its posts**<br>Screw terminals toward the cable end, so the end marked ANTENNA is on your right. Bring the light sensor and its wires out to one side first. Use the four M3 x 8 screws and stop when they're snug. | <img src="pictures/step-03.jpg" alt="Step 3" width="380"> |
| **4. Lay in the jack and fuse holder**<br>Drop the jack into the open round slot with its plug end toward the cable openings. Set the fuse holder flat beside it, with **no fuse in it**. Tighten a zip tie over each. | <img src="pictures/step-04.jpg" alt="Step 4" width="380"> |
| **5. Wire the power**<br>**Red:** jack + to one end of the fuse holder, then its other end to +12V on J1.<br>**Black:** jack − to GND on J1.<br>Tug each wire to check it holds. | <img src="pictures/step-05.jpg" alt="Step 5" width="380"> |
| **6. Check the power, then plug in the ESP32**<br>1. Put in the 5 amp fuse and plug in the 12V.<br>2. J1 should read about +12V. A minus sign means red and black are swapped.<br>3. J3 should read about 5V between 5V and GND.<br>4. The ESP32 socket should read about 4.7V between 5V and GND.<br>5. **Unplug the 12V.** If a number is off, stop and recheck PS1, D1 and the capacitors.<br>6. Press in the U1 chip, notch toward the antenna end, then the ESP32 with its antenna at the end marked ANTENNA. | <img src="pictures/step-06.jpg" alt="Step 6" width="380"> |
| **7. Press the radar into the cover**<br>Lay the cover face down on a towel, air slots at the top. The radar has two spots, because it has to sit level. Use the one marked UPRIGHT, or SIDEWAYS if that's how you'll hang it. Gold patches down, with its plug at the open cable slot. Push the short bar in until both feet touch the radar board. | <img src="pictures/step-07.jpg" alt="Step 7" width="380"> |
| **8. Press the light sensor in**<br>Using the clear dot? It's optional. Push it into its round hole from inside the cover, small end first, until it's flush with the front. Hold it on with a couple of REALLY small spots of super glue on its edge, and let them dry before you go on. Set the cover beside the base so the wires reach. Chip toward the round hole, wires in the open channel. Push the long bar in until it touches the sensor. If a pin is loose, put a drop of glue in its hole. | <img src="pictures/step-08.jpg" alt="Step 8" width="380"> |
| **9. Put two screws in the wall**<br>Pick the spot from [Where to put it](#where-to-put-it). The easy way is the [paper screw hole template](#screw-hole-template), which also marks the lock screw for step 10.<br>Doing it by hand? Drill for anchors, one straight above the other, exactly 1.47 in apart. The bottom of the case ends up about 4 1/2 in below the lower screw. Leave the #6 heads out 1/8 in.<br>**Hanging it sideways?** Put them side by side and level instead. The top of the case goes to your left and the cables come out on the right. | <img src="pictures/step-09.jpg" alt="Step 9" width="380"> |
| **10. Hang the base**<br>Have someone hold the cover close by so it doesn't pull on the sensor wires. Put the keyholes over the screws and slide the base down. Level it, then drive the #6 flat-head screw through the open hole near the edge so it can't lift off. | <img src="pictures/step-10.jpg" alt="Step 10" width="380"> |
| **11. Connect the strip wires**<br>[Run the strip](#run-the-strip) first. **12V still unplugged.** Lay the four wires in the wide open slot and match them to J2 by name. From the right they are GND, BI, DI, +12V. Tighten the last zip tie over them. | <img src="pictures/step-11.jpg" alt="Step 11" width="380"> |
| **12. Plug in the radar and test it**<br>Push the radar cable onto J3, matching 5V, GND, TX, RX by name. Plug in the 12V and see that the strip follows you. Then pull the plug out of the wall outlet and leave the other end in the jack. | <img src="pictures/step-12.jpg" alt="Step 12" width="380"> |
| **13. Hook the cover on**<br>Tilt the top in and drop its two hooks into the slots in the base. Tuck the loose wires into the space below the board. Swing the bottom in with the cables in their openings. It should close without force. If it won't, a wire is pinched. | <img src="pictures/step-13.jpg" alt="Step 13" width="380"> |
| **14. Lock it from underneath**<br>One M3 x 10 flat-head screw, up through the bottom edge. Stop when it's snug, then plug the 12V back in. | <img src="pictures/step-14.jpg" alt="Step 14" width="380"> |

## Screw hole template

[![Screw hole template for upright and sideways](screw-hole-template.png)](screw-hole-template.png)

Print [screw-hole-template.pdf](screw-hole-template.pdf) or [screw-hole-template.png](screw-hole-template.png) on letter paper, landscape, at **100% or Actual size**, not Fit to page. The PDF is the surest way to get the right size.

**Check the printed ruler with a tape measure before you drill.** It has to be exactly 5 in.

Cut out the shape you want, tape it to the wall, level the dashed line and mark the three X's. Screws 1 and 2 hold the case. Screw 3 locks it in place.

## Where to put it

![The case on the end wall and the strip along the baseboard](pictures/in-the-hall.jpg)

| Where the case goes | How well it works | What to do for it |
| --- | --- | --- |
| Middle of the end wall, 5 to 6 ft up, facing straight down the hall | Best. The radar sees your whole body | Get about 7 ft of strip cable, and make sure the power cord reaches. If the light runs too far ahead of you, lower **how far ahead of you** |
| Middle of the end wall, about 1 1/2 ft up | Works. It only sees legs, so it can be late picking you up | Nothing to start. The case comes set for this height |
| End wall, off to one side | Works, up to about 4 ft from the middle of the hall | Teach it the area. It learns that it's off center |
| Turned a little instead of straight | Works, but straight is better | Teach it the area. If it still misses you at the far end, straighten the case |
| End wall with a washer, dryer or fan on the other side | Trouble. The radar sees through walls and picks up things that move | Use the other end of the hall if you can |
| A side wall partway down the hall, the ceiling, or around a corner | Won't work. The case measures how far you are from the end wall | Move it to an end wall |
| Behind metal, a mirror or foil-backed insulation | Won't work. The radar can't see through metal | Move it |

The radar reaches about 20 ft. Curtains, plants or anything else that moves in front of it can set it off. Keep the air slots clear, and use a UL-listed power supply with the 5 amp fuse in place.

## Run the strip

1. Run the strip along the baseboard in the aluminum channel, starting at the case wall. The arrows on the strip point **away** from the case.
2. Screw the clips to the baseboard, snap in the track, stick the strip down and snap on the cover. Cut the track with a hacksaw.
3. Cut the strip to length only on a cut line. Solder the four wires to the start end: GND to GND, BI to BI, DI to DI, +12V to +12V. Go by the letters on the strip, not the wire colors.
4. The track is metal. Put tape over the solder joints and the cut end of the strip so no bare copper touches it.
5. Don't let the strip shine straight into the light sensor.

## Set it up from your phone

<img src="pictures/setup-page.png" alt="The setup page" width="480">

1. On the phone, open Wi-Fi and join **Follow Me Lights**. The password is `followme123`.
2. If the phone says there's no internet, choose to stay connected.
3. Open the browser and type `http://192.168.4.1`. If it won't open, turn off mobile data and try again.
4. **LED strip.** Press **Light up the strip**. The first light turns green, the last turns red and the rest go blue. Change the number until red is on the very last light.
5. **Area for Lights.** Set the length and width. Press **Start**, then walk down the middle to the far end and back. This is how it learns to ignore the rooms next door.
6. **How dark it has to be.** Wait until the hall is as dark as you want before the lights work. Press **Use the light level right now**.
7. **Color and brightness.** Pick what you like.
8. **Password.** Under **Wi-Fi password, updates and reset**, change the password. The starting one is printed right here for anyone to read. The case restarts, and you join it again with the new one.

Everything saves by itself. The phone is only needed when you want to change something.

## Get it working right

Do these in order, with the setup page open in your hand.

1. **Test in daylight.** Turn on **Ignore the light level** while you adjust things. Turn it back off when you're done.
2. **Check that the radar sees you.** Walk the hall and watch the picture at the top of the page. The white dot is you. It should follow you the whole way.
3. **If the dot doesn't show up or jumps around,** fix the case first: straighten it, move it, or clear what's in front of it. Settings won't fix that.
4. **If the dot follows you but the lights don't,** press **Light up the strip** and check the number of lights, then check the length of the area.
5. **Teach it again** with **Start** any time you move or turn the case, even a little.
6. **Then use Fine tuning.** Change one slider a little, about 6 in, and walk in and out twice before you change anything else.

The case starts with these: how far ahead 4 ft 5 in, notice you 8 ft 4 in before the area, glow 1 ft 4 in each side, stay on 1.2 seconds. If you get lost, go back to those.

| If this happens | Change this |
| --- | --- |
| The light lags behind you walking toward the case | Raise **how far ahead of you** |
| The light runs too far ahead of you walking toward the case | Lower **how far ahead of you** |
| It comes on with nobody there | Look for a dot on the picture to see where it thinks someone is. Move whatever is moving there, or lower the width and teach it again |
| It's late coming on when you walk in | Raise **notice you this far before the area** |
| It comes on when you're only near the far end | Lower **notice you this far before the area** |
| It shuts off when you stand still | Raise **stay on after it loses you** |
| The pool of light is too small | Raise **how far the glow reaches** |

## Limits and known issues

| Limit | The most it can do |
| --- | --- |
| Lights on one box | 300, one full roll, 16 ft 4 in |
| Distance from the case | About 20 ft, as far as the radar is rated to see |
| People at once | 3 |
| Hall shape | One straight hall. For a longer hall, put a second box and strip at the other end |

- **It sees through walls.** A washer, dryer, fan or someone in the next room can set it off. Teach it the area first, then lower the width.
- **Pets and curtains** can set it off too.
- **Stand still and it may lose you.** The lights go off about a second later. Raise **stay on after it loses you**.
- **Right up against the case,** closer than about 2 1/2 ft, it may not see you.
- **Red and green can be swapped** on some strips. The setup page can't fix that. In [the source file](source/hallway-standalone.yaml), change `channel_colors` from `RGB` to `GRB`, build it with ESPHome and load it again.
- **Big glow with several people:** the program dims the strip a little so it stays within the 5 amp supply.
- **Your phone has no internet** while it's on the case's Wi-Fi. That's normal.

## If something isn't right

| Problem | Fix |
| --- | --- |
| No Follow Me Lights Wi-Fi | Check the fuse, then the 5V at J3. If the power is good, load the program again |
| The strip test shows nothing | Check that DI on the board goes to DI on the strip, at the end the arrows start from |
| Only part of the strip lights | Raise the number of lights, then check the solder joint where it stops |
| The page says No light sensor found | Check the four sensor wires. SDA and SCL are easy to swap. Until it's fixed the lights work day and night |
| The page says Nobody in the area while you're in it | Check the radar cable. TX goes to TX and RX goes to RX on this board |
| It comes on when someone is in the next room | Press **Start** and teach it the area again, or lower the width |
| It stays off at night | Read the light level on the page. Raise the number, or find what's shining on the case |
| Forgot the password | Take the cover off and hold BOOT on the ESP32 for 5 seconds. Every setting goes back to the start |

To load a newer program later, use **Load it** at the bottom of the setup page with the `.ota.bin` file. Your settings stay.

## Home Assistant version

Same board, radar, strip and case, with a different program. You control it from Home Assistant: on and off, color, brightness, who's in the hall, and your own automations. There's no phone setup page.

> This is the program that runs in the author's own hall, with the private and house-specific parts taken out. The cleaned-up copy builds, but this exact copy hasn't been run on a board. Expect to tune the numbers for your hall.

1. Build the board and case the same way as above. Leave out the light sensor, because this program doesn't use it. The clear dot is still recommended, to help keep dust out of the hole.
2. In ESPHome, make sure your secrets have `wifi_ssid` and `wifi_password`.
3. Create a new device and replace its program with [follow-me-lights-ha.yaml](home-assistant/follow-me-lights-ha.yaml). If ESPHome made an encryption key for the device, keep it under `api:`.
4. Change the numbers in **Set these for your hall** at the top: how many lights, and how long and wide the hall is.
5. Load it onto the ESP32 by USB with the ESP32 **out of the board**. After that, updates go over Wi-Fi.
6. Home Assistant finds it by itself. Add it when it shows up.
7. Want it only at night? Use [only-when-dark-automation.yaml](home-assistant/only-when-dark-automation.yaml) with your own light sensor.

**Tuning:** turn on the **Setup Radar** sensor, which is off until you enable it. It shows where the radar sees people, as sideways and distance in millimeters. Stand at the far end and on each side of the hall, and use those numbers.

**Washer or dryer behind the wall?** The radar can see them spinning. Put your washer's power sensor or dryer's vibration sensor in the program, and it ignores the machine while it runs.

**Keep the effect set to Follow Me.** With no effect picked, the whole strip lights at once and can pull more than the 5 amp fuse allows.

## MagicMirror

See your hall live on your [MagicMirror](https://magicmirror.builders), and turn the lights on and off, change the color and more. It can also wake the mirror when somebody walks in. It works with or without Home Assistant.

![Hall lights on the mirror](magicmirror/pictures/on-the-mirror.png)

Everything you need is in the [magicmirror folder](magicmirror), with instructions for every tap and click. It's brand new. It runs on the author's own mirror and hall lights with Home Assistant. The version without Home Assistant builds, but hasn't been run on a real board yet.
