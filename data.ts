
import { RateLimiter, Heuristic } from './types';

export const RATE_LIMITERS: RateLimiter[] = [
  {
    id: 'waiter',
    title: 'The Waiter',
    subtitle: 'Instructional Dependency',
    iconName: 'Zap',
    diagnosis: "Look, they're robots. You programmed them to wait for your whistle. Now they're standing there like they're waiting for a bus that's never coming. If you have to tell them what to do every possession, you're the problem, Doc.",
    fix: 'Chaos Tag 1v1',
    constraints: [
        'No whistles allowed. Only visual cues.',
        'Coach starts by throwing the ball randomly.',
        'Immediate live play upon contact.'
    ],
    scaleDown: "Shrink the court. Make the space tiny so they have no choice but to interact.",
    scaleUp: "Add a second tagger. Force them to solve two problems at once. Kill the zombie brain."
  },
  {
    id: 'scaredy-cat',
    title: 'The Scaredy-Cat',
    subtitle: 'Fear of Contact',
    iconName: 'ShieldAlert',
    diagnosis: "Your players think the ball is made of fine china and the floor is molten lava. They dodge contact like it's a tax audit. We need to normalize the 'bump' before they turn into ghosts.",
    fix: 'The Gauntlet Bump',
    constraints: [
        'Offense must touch the defender with their shoulder before shooting.',
        'No soft fouls—play through the hack.',
        'Score counts triple if you finish through a chest-bump.'
    ],
    scaleDown: "Use contact pads. Let them feel the pressure without the bruises.",
    scaleUp: "Live 1v1 where the defender is allowed to hand-check. Make it ugly."
  },
  {
    id: 'butterfingers',
    title: 'Butterfingers',
    subtitle: 'Oculomotor Lag',
    iconName: 'EyeOff',
    diagnosis: "Their eyes are glued to the ball like a moth to a lightbulb. They can't see the open man because they're too busy making sure the ball hasn't disappeared. Their internal 'modem' is running on 56k dial-up.",
    fix: 'Peripheral Passing Gauntlet',
    constraints: [
        'Passers must name the number of fingers held up by a sideline coach.',
        'No-look passes only.',
        'Target moves every 3 seconds.'
    ],
    scaleDown: "Slow the ball down. Use a heavier ball or slower pass speed.",
    scaleUp: "Add a 'Strobe' element. Have a player wave a towel in their vision line."
  },
  {
    id: 'blank-map',
    title: 'The Blank Map',
    subtitle: 'No Heuristics',
    iconName: 'Map',
    diagnosis: "They're running around like headless chickens in a lightning storm. They know the plays, but they don't know the game. They're missing the 'Cheat Codes' of spacing and timing.",
    fix: '3-on-3 No-Dribble Flow',
    constraints: [
        'Zero dribbles allowed. Move the ball or die.',
        '3-second fuse: Holding the ball for 3 seconds is a turnover.',
        'Must fill the corners on every transition.'
    ],
    scaleDown: "Add a 'Joker' player who can't be guarded. Simplify the choices.",
    scaleUp: "Timed possessions. 12 seconds to get a shot at the rim. High pressure."
  },
  {
    id: 'early-bird',
    title: 'The Early Bird',
    subtitle: 'Rebound Timing',
    iconName: 'Timer',
    diagnosis: "Jumping before the ball even hits the iron. It's like they're trying to catch a flight that hasn't landed yet. Total lack of 'perceptual-motor' synchronization. They're early, and they're empty-handed.",
    fix: 'The Rim-Tap Delay',
    constraints: [
        'Rebounder must tap the backboard before securing the ball.',
        'Must stay on the floor until the ball hits the rim.',
        'Box-out must last 2 full seconds.'
    ],
    scaleDown: "Lower the rim or use a soft ball to increase hang time.",
    scaleUp: "Two players fighting for one ball with a 1-second delay start."
  },
  {
    id: 'modem',
    title: 'The Modem',
    subtitle: 'Transition Lag',
    iconName: 'WifiOff',
    diagnosis: "High-ping players. The ball is going one way, and their brains are still processing the last missed layup. They're lagging in real life. By the time they 'load' the defense, the game is over.",
    fix: 'The Trigger Sprint',
    constraints: [
        'Automatic sprint on any rim-clang.',
        'Ball must not touch the floor on the outlet.',
        'First pass must be across half-court.'
    ],
    scaleDown: "Half-court transition. Shorter distance to 'load' the solution.",
    scaleUp: "Full court continuous 5-on-0 into 2-on-3. Maximum chaos."
  }
];

export const HEURISTICS: Heuristic[] = [
  { id: '1', name: 'The 3-Second Fuse', rule: 'Explode or Move.', description: "If you hold the ball for 3 seconds without an advantage, you're a zombie. Kill the zombie. Pass or drive." },
  { id: '2', name: 'The Gap Rule', rule: 'Find the Air.', description: "If you can't see the defender's numbers, you're too close. Find the gap. Create the vacuum." },
  { id: '3', name: 'One-Second Finish', rule: 'Eyes on Rim.', description: "When you catch in the paint, you have one second to score. Thinking is for the locker room." },
  { id: '4', name: 'The Magnet Law', rule: 'Suck them in.', description: "Drive to the nail. Force two defenders to touch you. Then kick it. It's physics, kid." }
];
