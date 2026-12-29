# L U M I · Robot

**A camera-enabled, voice-interactive mecanum rover.**

![Platform](https://img.shields.io/badge/Platform-ESP32-1477b5) ![Control](https://img.shields.io/badge/Control-Bluetooth_LE-168aad) ![Interface](https://img.shields.io/badge/Interface-Web_Remote-0e7490)

## Meet Lumi

Lumi brings together a mobile robot remote, expressive animated eyes, camera views and Gemini-powered conversation.

| System | Capabilities |
| --- | --- |
| Drive | Manual movement, auto, follow, dance and come modes |
| Vision | Robot camera, phone camera, pan and tilt controls |
| Personality | Animated face, blinking, happy and surprised expressions |
| Voice | Speech commands and spoken AI replies; English, Hindi and Telugu |
| Remote | Bluetooth LE, speed slider and keyboard controls |

## Getting started

1. Use the existing Lumi firmware and hardware configuration.
2. Open the remote on a supported browser in a secure HTTPS context.
3. Connect to LumiBot over Bluetooth. Test with wheels lifted before driving.
4. Configure the camera address if using the robot camera.
5. Optionally enter your own Gemini API key in the AI panel. Never commit keys to GitHub.

## Visual refresh

The `lumi-visual-upgrade` branch adds a dark cockpit theme, luminous eyes, softer eye motion, improved control styling and reduced-motion support. Existing JavaScript, commands and hardware configuration are unchanged.

Hardware operation and browser rendering require testing on the actual device. AI Face retains its existing automatic roaming behavior.
