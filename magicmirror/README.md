# Follow Me Lights on your MagicMirror

See your hall live on your [MagicMirror](https://magicmirror.builders). A dot moves when somebody walks. Tap to turn the lights on and off, change the color and more.

| On the mirror | More settings |
| --- | --- |
| ![Hall lights on the mirror](pictures/on-the-mirror.png) | ![More settings](pictures/more-settings.png) |

> **This is brand new.** It runs on my own mirror and hall lights with Home Assistant, using my own tuned copy of the program. The version without Home Assistant builds, but it hasn't been run on a real board yet. If something doesn't work, please [tell me here](https://github.com/cowboysdude/Directional-LED-Hall-lights/issues).

## Before you start

You need:

- Follow Me Lights, already built
- A MagicMirror that already works, version 2.22 or newer
- Your home Wi-Fi name and password. It has to be a **2.4 GHz** network
- A keyboard and mouse plugged into the mirror

There are only two parts:

- **Part 1:** put the lights on your home Wi-Fi
- **Part 2:** put the module on the mirror

Take your time. Do one step, then the next one.

---

## Part 1: Put the lights on your home Wi-Fi

**Do you use Home Assistant with your lights?**

- **No:** do 1A. Skip 1B.
- **Yes:** do 1B. Skip 1A.

### 1A. I don't use Home Assistant

**First, load the new program into the lights.** You do this from your phone.

1. On your phone, tap this link. The file downloads to your phone: [follow-me-lights-magicmirror.ota.bin](https://github.com/cowboysdude/Directional-LED-Hall-lights/raw/main/magicmirror/program/follow-me-lights-magicmirror.ota.bin)
2. Open your phone's **Settings**, then **Wi-Fi**.
3. Tap **Follow Me Lights**. The password is `followme123`, unless you changed it.
4. If your phone says there's no internet, choose to **stay connected**.
5. Open your phone's internet browser.
6. At the top, where you type web addresses, type `http://192.168.4.1` and press Go.
7. Scroll down. Tap **Wi-Fi password, updates and reset**.
8. Under **Load a new program**, tap the button to choose a file.
9. Pick the file you downloaded in step 1.
10. Tap **Load it**. Don't unplug the lights.
11. Wait until it says **Done**. Then wait one more minute.

*Building the lights for the first time? Follow the main guide, but at "Load the program" use [follow-me-lights-magicmirror.factory.bin](https://github.com/cowboysdude/Directional-LED-Hall-lights/raw/main/magicmirror/program/follow-me-lights-magicmirror.factory.bin) instead. Then start here at the next step.*

**Now tell the lights about your home Wi-Fi.**

12. Look at your phone's Wi-Fi again. If it left **Follow Me Lights**, tap it to join again.
13. Open `http://192.168.4.1` again.
14. Scroll down. Tap **MagicMirror: join your home Wi-Fi**.

    <img src="pictures/join-home-wifi.png" alt="The home Wi-Fi boxes" width="300">

15. In the first box, type your home Wi-Fi name. Big letters and little letters matter.
16. In the second box, type your home Wi-Fi password.
17. Tap **Join**. Tap **Join** again.
18. Put your phone back on your **home** Wi-Fi.
19. Wait one minute.
20. In your phone's browser, open `http://follow-me-lights.local`
21. Do you see the lights' page? **It worked!**
22. Scroll down and tap **MagicMirror: join your home Wi-Fi**. It shows an address, like `192.168.1.50`. **Write that number down.**

**Didn't work?** You probably typed the Wi-Fi name or password wrong. Wait two minutes. The **Follow Me Lights** Wi-Fi comes back. Go back to step 12 and try again.

*From now on, open the lights' page with `http://follow-me-lights.local` while you're on your home Wi-Fi.*

Now go to **Part 2**.

### 1B. I use Home Assistant

You already put the lights in with **ESPHome**, so your lights are on your Wi-Fi. They just need the program that can talk to a mirror.

1. Open Home Assistant, then open **ESPHome**.
2. Find **Follow Me Lights** and click **Edit**.
3. Click in the program. Press **Ctrl+A**, then **Ctrl+C**. Paste it into a text file and save it. That's your spare copy, just in case.
4. Open [follow-me-lights-ha-magicmirror.yaml](follow-me-lights-ha-magicmirror.yaml). Click the **copy** button at the top right of the file (two little squares).
5. Go back to ESPHome. Click in the program, press **Ctrl+A**, then **Ctrl+V**.
6. Look near the top for **Set these for your hall**. Type in the same numbers you had before. They're in your spare copy.
7. Did your old program have a line that starts with `key:` under `api:`? Copy that whole part back in. Did it have a `password:` line under `ota:`? Copy that back too.
8. Click **Save**, then **Install**, then **Wirelessly**.
9. Wait until it's finished. The first time can take 10 minutes or more.
10. In a browser at home, open `http://follow-me-lights.local/text_sensor/Live`. If you see a line of numbers, **it worked!** (Did you change `node_name`? Use that name in place of `follow-me-lights`.)

*In Home Assistant, leave **Live** turned off. It changes four times a second and would fill up your history.*

Now go to **Part 2**.

---

## Part 2: Put the module on the mirror

Do this **on the mirror's computer**, with the keyboard and mouse.

### Get the module

1. Is the mirror filling the whole screen? Hold **Ctrl** and press **M**. It shrinks out of the way.
2. Open the **Terminal**. Hold **Ctrl** and **Alt** and press **T**. Or click the little black box with `>_` in it, usually at the top of the screen.
3. Copy this whole line, paste it in the Terminal, and press **Enter**. To paste, press **Ctrl+Shift+V**.

   ```bash
   cd ~/MagicMirror/modules && curl -L https://github.com/cowboysdude/Directional-LED-Hall-lights/raw/main/magicmirror/MMM-FollowMe.tar.gz | tar xz
   ```

4. Now copy this line, paste it, and press **Enter**:

   ```bash
   ls ~/MagicMirror/modules/MMM-FollowMe
   ```

5. Do you see `MMM-FollowMe.js` in the list? Good. Go on.

There's nothing else to install.

### Turn it on

6. Make a spare copy of your settings. Paste this and press **Enter**:

   ```bash
   cp ~/MagicMirror/config/config.js ~/MagicMirror/config/config.js.spare
   ```

7. Open your settings. Paste this and press **Enter**:

   ```bash
   nano ~/MagicMirror/config/config.js
   ```

8. Press the **down arrow** until you find the line that says `modules: [`
9. Press the **End** key. Then press **Enter** to make an empty line under it.
10. Copy all of this and paste it on the empty line:

    ```js
    		{
    			module: "MMM-FollowMe",
    			position: "top_right",
    			config: {
    				address: "follow-me-lights.local"
    			}
    		},
    ```

    Don't miss the comma at the very end.
11. If you wrote down a number in Part 1, like `192.168.1.50`, use it in place of `follow-me-lights.local`. Keep the quote marks.
12. Press **Ctrl+O**, then **Enter**. That saves it.
13. Press **Ctrl+X**. That closes it.
14. Start the mirror's computer over. Paste this and press **Enter**:

    ```bash
    sudo reboot
    ```

15. Wait for the mirror to come back. If it doesn't start by itself, start it the way you always do.
16. Walk down the hall and watch the dot move. **You did it!** 🎉

---

## Things you can change

Put any of these inside `config: { }`, under the `address` line. Put a comma at the end of each line.

| Type this | What it does | If you leave it out |
| --- | --- | --- |
| `address: "192.168.1.50"` | Where your lights are | `"follow-me-lights.local"` |
| `title: "Hall lights"` | The name at the top | `"Hall lights"` |
| `showControls: false` | Hides the buttons, for a mirror with no touch | `true` |
| `showMap: false` | Hides the moving picture | `true` |
| `width: 340` | How wide it is | `340` |
| `wakeMirror: true` | The mirror goes black when the hall is empty and comes back when somebody walks in | `false` |
| `sleepAfter: 120` | How many seconds with nobody there before it goes black | `120` |

**No touchscreen?** Set the lights right here. The mirror sends these to the lights each time it connects:

| Type this | What it does |
| --- | --- |
| `brightness: 60` | How bright, 5 to 100 |
| `color: "#ffb45a"` | The color. This one is warm white |
| `glow: 16` | How far the light reaches each side of you, in inches, 4 to 60 |
| `ahead: 53` | How far ahead of you it lights when you walk in, in inches, 0 to 96 |
| `stayOn: 1.2` | How many seconds it stays on after you're gone, 0.5 to 30 |

Here's one with a few of them turned on:

```js
		{
			module: "MMM-FollowMe",
			position: "top_right",
			config: {
				address: "192.168.1.50",
				showControls: false,
				wakeMirror: true,
				sleepAfter: 300,
				brightness: 60,
			}
		},
```

**Two halls?** Put the whole block in twice, with a different `address` and `title` in each one.

**Black isn't off.** `wakeMirror` makes the screen black, but the screen itself stays on. That way it wakes up right away. Tap or click the black screen to wake it yourself.

## If something isn't right

| What you see | Do this |
| --- | --- |
| The mirror is all black or says there's a mistake in the config | A comma or a bracket is missing. Get your spare copy back: `cp ~/MagicMirror/config/config.js.spare ~/MagicMirror/config/config.js` then do steps 7 to 14 again |
| **Looking for the lights...** and it never stops | Use the number address from Part 1 instead of `follow-me-lights.local`. Check that the lights are plugged in, and that the mirror and the lights are on the same Wi-Fi |
| It worked, then stopped a few days later | Your router gave the lights a new number. Look it up again at `http://follow-me-lights.local`, or tell your router to always give the lights the same one |
| **Check the address in config.js** | There's a typing mistake in the address |
| The dot moves but the lights don't come on | If it says **Waiting for dark**, that's normal. The hall is too bright |
| Nothing happens when you tap | The mirror needs a touchscreen or a mouse for the buttons |

## Get a newer version

Do steps 3 and 14 again. Your settings stay.

## For people who write modules

It sends `FOLLOWME_PERSON` when somebody walks in and `FOLLOWME_EMPTY` when the hall is empty, so other modules can use it. It listens for `FOLLOWME_ON`, `FOLLOWME_OFF` and `FOLLOWME_BRIGHTNESS` (5 to 100), so a scheduler module can run the lights.

**Good to know:** once the lights are on your home Wi-Fi, anybody on that Wi-Fi can open their page. Don't open them to the internet through your router.
