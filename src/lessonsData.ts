import { LearnLesson } from "./types";

export const LEARN_LESSONS: LearnLesson[] = [
  {
    id: "reading-mode",
    title: "Enable Reading Mode",
    tagline: "Soothe your eyes with warm lighting filters.",
    illustration: "BookOpen",
    shortExplanation: "Reduce persistent eye strain and block sleep-disrupting blue light wavelengths on Android.",
    fullContent: [
      "Step 1: Open your phone Settings screen.",
      "Step 2: Tap on Display configurations settings.",
      "Step 3: Select Reading Mode or Reading & Contrast.",
      "Step 4: Enable Reading Mode active switch button."
    ],
    completed: false,
    completionBadge: "Reading Shield",
    steps: [
      {
        title: "Step 1: Open Settings",
        description: "Swipe down on your screen and tap the Gear icon, or open your application list and tap Settings.",
        visualId: "settings_gear"
      },
      {
        title: "Step 2: Access Display Settings",
        description: "Scroll down to browse through Settings categories and select 'Display'.",
        visualId: "display_settings"
      },
      {
        title: "Step 3: Select Reading Mode",
        description: "Inside Display settings, scroll down and click 'Reading Mode' or 'Eye Comfort Shield' option.",
        visualId: "reading_select"
      },
      {
        title: "Step 4: Flip the Switch ON",
        description: "Tap the main enable slider to activate the system-wide warm orange temperature filter.",
        visualId: "reading_toggle"
      },
      {
        title: "Step 5: Feel the Difference",
        description: "Compare: The screen is now filtered of harsh sleep-suppressing blue wavelengths. It is much easier on your eyes!",
        visualId: "reading_compare"
      }
    ],
    quiz: {
      question: "What is the primary visual benefit of turning on Reading Mode on your phone?",
      options: [
        "It increases processor speed and opens apps faster",
        "It tints your screen to a warm amber shade, filtering harsh blue light",
        "It mutes all direct calls and text alerts",
        "It doubles battery storage capacity"
      ],
      correctAnswerIndex: 1,
      explanation: "Reading Mode filters out artificial high-energy blue light (450-480nm) by applying a warm, amber-tinted palette across all applications, significantly lowering overall retinal fatigue."
    }
  },
  {
    id: "bedtime-mode",
    title: "Enable Bedtime Mode",
    tagline: "Wind down naturally into restorative delta sleep.",
    illustration: "Moon",
    shortExplanation: "Ditch sleepless hours by fading your phone screen into a peaceful, grayscale layout.",
    fullContent: [
      "Step 1: Navigate to Digital Wellbeing and parental controls in Settings.",
      "Step 2: Tap Bedtime Mode option under disconnect options.",
      "Step 3: Select schedule or toggle it active.",
      "Step 4: Notice your screen shifting calmly to grayscale mood."
    ],
    completed: false,
    completionBadge: "Dream Weaver",
    steps: [
      {
        title: "Step 1: Digital Wellbeing Settings",
        description: "Go to Settings and select 'Digital Wellbeing & Parental Controls'.",
        visualId: "settings_wellbeing"
      },
      {
        title: "Step 2: Select Bedtime Mode",
        description: "Under the 'Ways to disconnect' header, select 'Bedtime Mode'.",
        visualId: "bedtime_select"
      },
      {
        title: "Step 3: Choose Your Schedule",
        description: "Set a regular automatic schedule (e.g., 10:00 PM to 7:00 AM) or tap 'Turn on now'.",
        visualId: "bedtime_schedule"
      },
      {
        title: "Step 4: Reclaim Quiet Grayscale",
        description: "Watch your phone colors melt into grayscale. Gray icons de-stimulate dopamine triggers instantly.",
        visualId: "bedtime_grayscale"
      }
    ],
    quiz: {
      question: "Why does Bedtime Mode display your screen in Grayscale (black and white)?",
      options: [
        "To save processing memory in overnight cache",
        "To make screen contents less visually stimulating and break dopamine loops",
        "Because colorful screens are expensive to project",
        "To flag that your screen backlight is broken"
      ],
      correctAnswerIndex: 1,
      explanation: "Grayscale removes visual stimulation triggers, rendering feed pictures and games unappealing, breaking dopamine variable reward feedback loops before sleep."
    }
  },
  {
    id: "focus-mode",
    title: "Turn on Focus Mode",
    tagline: "Silence digital chatter and master deep work.",
    illustration: "Zap",
    shortExplanation: "Block selected distracting applications temporarily while preserving essential tools.",
    fullContent: [
      "Step 1: Swipe Quick Settings or search Settings.",
      "Step 2: Choose target apps you wish to temporarily pause.",
      "Step 3: Activate Focus Mode to lock access.",
      "Step 4: Gaze at paused, locked grayed-out application widgets safely."
    ],
    completed: false,
    completionBadge: "Deep Work Ninja",
    steps: [
      {
        title: "Step 1: Swipe to Quick Panel",
        description: "Swipe down twice from the top of your home screen, then look for the 'Focus Mode' card.",
        visualId: "focus_swipe"
      },
      {
        title: "Step 2: Select Distracting Apps",
        description: "Choose social feeds, games, or chat programs you want to temporarily lock away.",
        visualId: "focus_choose_apps"
      },
      {
        title: "Step 3: Tap 'Turn On Now'",
        description: "Press the button to initiate the session blocks. You can also establish a timer block.",
        visualId: "focus_activate"
      },
      {
        title: "Step 4: Silent Peace Realized",
        description: "Distracting apps are greyed-out and disabled. No notifications, no alerts, purely focus.",
        visualId: "focus_benefit"
      }
    ],
    quiz: {
      question: "What happens to selected distracting apps when Focus Mode is activated?",
      options: [
        "They are permanently uninstalled from your storage device",
        "They are grayed-out and locked, with all notification alerts temporarily silenced",
        "They are shared publicly to your friends catalog",
        "They consume twice as much network data feed"
      ],
      correctAnswerIndex: 1,
      explanation: "Focus Mode temporarily restricts entry, grays out launcher app icons, and mutes notification signals for paused apps, creating a clean cognitive barrier."
    }
  },
  {
    id: "reduce-brightness",
    title: "Reduce Screen Brightness",
    tagline: "Dim lighting to reduce optical stress.",
    illustration: "Sun",
    shortExplanation: "Dimming high contrast displays prevents ocular muscle contractions and saves valuable fuel.",
    fullContent: [
      "Step 1: Swipe down from the top edge to view the brightness slider.",
      "Step 2: Slide leftwards to turn intense lumens down.",
      "Step 3: Toggle 'Extra Dim' or 'Auto Brightness' settings for optimal vision."
    ],
    completed: false,
    completionBadge: "Light Whisperer",
    steps: [
      {
        title: "Step 1: Open the Control Slide",
        description: "Swipe your finger down. The brightness slider bar regulates active power level.",
        visualId: "brightness_slide_open"
      },
      {
        title: "Step 2: Adjust Slider Left",
        description: "Slide the level indicator knob left to immediately lower screen lumens.",
        visualId: "brightness_drag_left"
      },
      {
        title: "Step 3: Turn on 'Extra Dim'",
        description: "At night, enable 'Extra Dim' toggle to secure low-light levels below standard slider thresholds.",
        visualId: "brightness_extra_dim"
      }
    ],
    quiz: {
      question: "What Android toggling utility enables screen dimming below the standard lowest bar range?",
      options: [
        "Overclock Engine",
        "Extra Dim / Extra Dark Mode setting",
        "Deep Standby Sleep setting",
        "Graphic Boost"
      ],
      correctAnswerIndex: 1,
      explanation: "The 'Extra Dim' setting on Android reduces display contrast beyond standard thresholds, keeping your retinas relaxed during late night tasks."
    }
  },
  {
    id: "eye-comfort",
    title: "Enable Eye Comfort Mode",
    tagline: "Eliminate sleep-disrupting blue glare.",
    illustration: "ShieldAlert",
    shortExplanation: "Protect delicate photoreceptive pathways from high-frequency blue rays.",
    fullContent: [
      "Step 1: Navigate to Display inside Settings.",
      "Step 2: Focus on 'Eye Comfort Shield' selections.",
      "Step 3: Switch the comfort mode active.",
      "Step 4: Scale the color temperature warmer."
    ],
    completed: false,
    completionBadge: "Ocular Sentinel",
    steps: [
      {
        title: "Step 1: Open Display settings",
        description: "Open the Display Category card under the system control menu.",
        visualId: "settings_display_comfort"
      },
      {
        title: "Step 2: Enter Eye Comfort Shield",
        description: "Tap the item named 'Eye Comfort Shield' or 'Adaptive Eye Protection'.",
        visualId: "eye_comfort_select"
      },
      {
        title: "Step 3: Toggle Active Switch",
        description: "Switch the toggler ON to immediately turn harsh blue hues into gentle yellow warmth.",
        visualId: "eye_comfort_toggle"
      },
      {
        title: "Step 4: Warm Color Temperatures",
        description: "Slide the temperature setting warmer for customized optimal relaxation.",
        visualId: "eye_comfort_temp"
      }
    ],
    quiz: {
      question: "How does Eye Comfort Mode protect your biological sleep rhythm?",
      options: [
        "By automatically locking display entry steps",
        "By filtering sleep-disrupting blue spectrum rays that trick your brain into thinking it is daytime",
        "By displaying a virtual ocean relaxing video feed",
        "By translating texting screens to vocal files"
      ],
      correctAnswerIndex: 1,
      explanation: "By actively filtering blue light wavelengths, it allows the pineal gland to produce melatonin, facilitating biological sleep cues."
    }
  },
  {
    id: "dark-mode",
    title: "Enable Dark Mode",
    tagline: "Protect your sight and conserve battery.",
    illustration: "SunMoon",
    shortExplanation: "Convert high-energy white backgrounds into deep space tones.",
    fullContent: [
      "Step 1: Go into Display Settings in phone parameters.",
      "Step 2: Choose 'Dark' layout mode.",
      "Step 3: Establish active automatic 'Sunset to Sunrise' timers."
    ],
    completed: false,
    completionBadge: "Shadow Rider",
    steps: [
      {
        title: "Step 1: Access Display Settings",
        description: "Settings -> Display options contains all screen colors.",
        visualId: "display_settings_dark"
      },
      {
        title: "Step 2: Click 'Dark Mode'",
        description: "Select 'Dark Mode' or 'Dark Theme' to shift white screens into dark charcoal hues.",
        visualId: "dark_mode_select"
      },
      {
        title: "Step 3: Set Schedule",
        description: "Tap Schedule, then select 'Sunset to Sunrise' so dark mode turns on naturally.",
        visualId: "dark_mode_schedule"
      }
    ],
    quiz: {
      question: "Which dark mode setting triggers automatic themes without manual configuration?",
      options: [
        "Force Screen Rotate",
        "Sunset to Sunrise or Custom Time Scheduler",
        "Cloud Storage link",
        "Double Tap wake-up"
      ],
      correctAnswerIndex: 1,
      explanation: "The 'Sunset to Sunrise' automatic schedule utilizes geolocation / local timezone clocks to swap themes smoothly as natural light changes."
    }
  },
  {
    id: "reduce-notifications",
    title: "Reduce Notifications",
    tagline: "Silence chaotic alarms and rule your attention.",
    illustration: "BellOff",
    shortExplanation: "Reclaim fragmented focus by turning off noise from attention-starved applications.",
    fullContent: [
      "Step 1: Browse to Notification parameters.",
      "Step 2: Tap App Notifications filter panels.",
      "Step 3: Shut off alerts for noisy non-human apps.",
      "Step 4: Establish aggregated time summary logs."
    ],
    completed: false,
    completionBadge: "Focus Keeper",
    steps: [
      {
        title: "Step 1: Navigate to 'Notifications'",
        description: "Open phone Settings and click on the 'Notifications' category.",
        visualId: "settings_notif"
      },
      {
        title: "Step 2: Open App Notifications",
        description: "Tap 'App Notifications' to view a full catalog list of enabled applications sorted by noise alerts.",
        visualId: "notif_app_list"
      },
      {
        title: "Step 3: Switch Off Distracting Alerts",
        description: "Scan the list. Click toggles to OFF for social feeds, non-critical alerts, and games.",
        visualId: "notif_toggle_off"
      },
      {
        title: "Step 4: Silent Peace Restored",
        description: "Enjoy a silent notification experience. Only messages from actual friends show.",
        visualId: "notif_silent_peace"
      }
    ],
    quiz: {
      question: "What is the recommended setting for non-human notification alerts like games or promotions?",
      options: [
        "Keep them active with maximum volume",
        "Change ringtones to random music scales",
        "Turn off their notification flags completely in App parameters",
        "Leave screen turned ON indefinitely"
      ],
      correctAnswerIndex: 2,
      explanation: "Disabling notifications for games and advertising programs creates focus boundaries, keeping attention centered on high-intent actions."
    }
  },
  {
    id: "posture",
    title: "Healthy Phone Posture",
    tagline: "Fix tech neck and save your spine.",
    illustration: "UserCheck",
    shortExplanation: "Prevent persistent cervical spine fatigue and pressure loads with dynamic posture tips.",
    fullContent: [
      "Tip 1: Hold the phone near eye level.",
      "Tip 2: Tuck elbows close to torso sides.",
      "Tip 3: Straighten neck and decompress spine.",
      "Tip 4: Correct posture vs incorrect habits check."
    ],
    completed: false,
    completionBadge: "Spinal Overlord",
    steps: [
      {
        title: "Step 1: Raise Screen to Eye Level",
        description: "Your spine handles up to 60 lbs of pressure when looking down. Hold the screen level at eye range.",
        visualId: "posture_eye_level"
      },
      {
        title: "Step 2: Tuck Your Elbows In",
        description: "Keep elbows near your ribcage. This stabilizes arms, preventing posture slouching.",
        visualId: "posture_tuck_elbows"
      },
      {
        title: "Step 3: Unbend Your Neck",
        description: "Gently retract your jaw and straighten your posture. Keep your head straight above your spine.",
        visualId: "posture_unbend_neck"
      },
      {
        title: "Step 4: Compare Your Posture",
        description: "✔ Good: Arms raised, spine straight. ✘ Bad: Slouched shoulders, neck bent down 60°.",
        visualId: "posture_contrast"
      }
    ],
    quiz: {
      question: "Why should you lift your mobile screen level closer to eye height?",
      options: [
        "To block screen glare on sunny days",
        "To keep your neck straight and relieve up to 60 lbs of forward pressure on your cervical spine",
        "To record better video feeds on secondary lenses",
        "To increase network download speeds"
      ],
      correctAnswerIndex: 1,
      explanation: "Laying your chin against your chest causes isometric cervical muscle load. Lifting the device straightens your head load back onto your supportive skeletal frame."
    }
  },
  {
    id: "rule-20-20-20",
    title: "The 20-20-20 Visual Rule",
    tagline: "Reset eyes and clear optical fatigue.",
    illustration: "Activity",
    shortExplanation: "A visual technique to counteract ciliary strain and restore natural tear films.",
    fullContent: [
      "Action 1: Scrolling on screen devices.",
      "Action 2: Timer alerts you at 20-minute margins.",
      "Action 3: Focus on an object 20 feet away.",
      "Action 4: Hold target vision state for 20 seconds."
    ],
    completed: false,
    completionBadge: "Optic Ranger",
    steps: [
      {
        title: "Step 1: Screen Work in Progress",
        description: "Staring continuously locks ocular muscles, while reducing natural blinking from 15 down to 5 blinks/min.",
        visualId: "rule_screen_work"
      },
      {
        title: "Step 2: Establish a 20-Minute Timer",
        description: "When the timer rings, use it as a reminder to pause, slide focus away, and blink.",
        visualId: "rule_timer_alert"
      },
      {
        title: "Step 3: Look 20 Feet Away",
        description: "Redirect your eyes to look out a window or gaze at an object 20 feet (6 meters) away.",
        visualId: "rule_look_distance"
      },
      {
        title: "Step 4: Maintain state for 20 Seconds",
        description: "Hold focus for 20 seconds. This relaxes ciliary eye lenses completely and resets strain.",
        visualId: "rule_success"
      }
    ],
    quiz: {
      question: "What physical response is the 20-20-20 rule trying to achieve in ciliary eye muscles?",
      options: [
        "To flex ciliary muscles into high strength training",
        "To allow ciliary focal lenses to completely relax and reset visual focus",
        "To trigger high cortisol production",
        "To count steps toward health badges"
      ],
      correctAnswerIndex: 1,
      explanation: "Staring at close objects locks ciliary lenses. Looking 20 feet away allows ciliary lenses to flatten out, immediately resetting visual exhaustion."
    }
  },
  {
    id: "night-usage",
    title: "Night Phone Usage",
    tagline: "Keep glowing screens out of sleep zones.",
    illustration: "CloudMoon",
    shortExplanation: "Establish sleep boundaries to protect late-night melatonin cycles.",
    fullContent: [
      "Habit 1: Place phone on far table away from beds.",
      "Habit 2: Avoid reading in pitch dark with blue screens.",
      "Habit 3: Build a soothing device-free night routine."
    ],
    completed: false,
    completionBadge: "Midnight Knight",
    steps: [
      {
        title: "Step 1: Bed Separation Rule",
        description: "Place your charger on a desk or nightstand out of arms reach from your mattress.",
        visualId: "night_bed_table"
      },
      {
        title: "Step 2: No Pitch Dark Scrolling",
        description: "Avoid scrolling in bright contrasts in the dark. It creates severe eye muscle spasms.",
        visualId: "night_blanket_scroll"
      },
      {
        title: "Step 3: Restful Screen-Free Sleep",
        description: "Allow your brain 45 minutes of screen-free twilight to drift safely into restful sleep.",
        visualId: "night_peaceful_sleep"
      }
    ],
    quiz: {
      question: "Which spatial charging habit promotes optimal sleep hygiene?",
      options: [
        "Placing your phone under your pillow with notifications at high pitch",
        "Charging your device on a table outside of arms reach from the bed to prevent scrolling temptations",
        "Holding your screen continuous hours under bed sheets",
        "Leaving display screen illuminated"
      ],
      correctAnswerIndex: 1,
      explanation: "Setting your phone on a distant desk or nightstand prevents habitual checking, ensuring a screen-free wind down before bed."
    }
  },
  {
    id: "safe-charging",
    title: "Safe Charging Habits",
    tagline: "Maintain battery lifespan and avoid hazards.",
    illustration: "BatteryCharging",
    shortExplanation: "Charge safely on hard flat surfaces to prevent thermal build-up.",
    fullContent: [
      "Rule 1: Set charger to hard flat table surfaces.",
      "Rule 2: Use certified safe charger adapters.",
      "Rule 3: Unplug once cell fills to prevent extra thermal loads."
    ],
    completed: false,
    completionBadge: "Safety Warden",
    steps: [
      {
        title: "Step 1: Keep on Hard Surfaces",
        description: "✔ Good: Wooden study tables. ✘ Bad: Soft pillows, blankets, or on sheets where heat gets trapped.",
        visualId: "charging_surface"
      },
      {
        title: "Step 2: Use Certified Safe Parts",
        description: "Use charger cables from premium certified makers. Avoid frayed wires and broken plugs.",
        visualId: "charging_certified"
      },
      {
        title: "Step 3: Unplug and Unwind Cells",
        description: "Avoid keeping cells pegged at 100% heat on active power all weekend. Unplug once fully charged.",
        visualId: "charging_unplug"
      }
    ],
    quiz: {
      question: "Where is the SAFEST place to rest your phone while it is connected to a fast charger?",
      options: [
        "Hidden safely tucked under your plush bed sheets",
        "On top of a fluffy feather pillow",
        "Balanced flat on a hard, uninsulated surface like a desk or counter",
        "Directly inside a damp sink partition"
      ],
      correctAnswerIndex: 2,
      explanation: "Batteries warm up during fast charging. Hard, non-insulated surfaces dissipate heat, preventing thermal build-up and battery swelling."
    }
  },
  {
    id: "mindful-scrolling",
    title: "Mindful Scrolling Techniques",
    tagline: "Break dopamine scroll loops.",
    illustration: "Navigation",
    shortExplanation: "Interrupt endless scroll traps with conscious awareness boundaries.",
    fullContent: [
      "Loop 1: Falling into random endless scroll feeds.",
      "Loop 2: Promptly catching yourself and seeing time slip by.",
      "Loop 3: Closing the active application immediately.",
      "Loop 4: Heading out for a brief walk to restore focus."
    ],
    completed: false,
    completionBadge: "Zen Master",
    steps: [
      {
        title: "Step 1: Recognize the Endless Loop",
        description: "Feed systems use infinite scroll with no natural 'stop' cue, mimicking visual slot machines.",
        visualId: "scroll_loop"
      },
      {
        title: "Step 2: Catch the Drift Early",
        description: "When scrolling mindlessly, pause and ask yourself: 'Why did I open this application?'",
        visualId: "scroll_realize"
      },
      {
        title: "Step 3: Close the App Immediately",
        description: "Exit the social app or lock your screen immediately to disrupt the dopamine loop.",
        visualId: "scroll_close"
      },
      {
        title: "Step 4: Go for a Mindful Walk",
        description: "Step away. Go outside and focus on the real world around you for five minutes.",
        visualId: "scroll_walk"
      }
    ],
    quiz: {
      question: "Which mindful trick breaks passive loop scrolling?",
      options: [
        "Changing screens to landscape layout",
        "Catching yourself, closing the app immediately, and physically stepping away for a walk",
        "Swapping apps to another social platform",
        "Increasing overall display scroll speed"
      ],
      correctAnswerIndex: 1,
      explanation: "Conscious realization paired with physical action breaks attention loops, restoring clear spatial presence and mindful balance."
    }
  }
];
