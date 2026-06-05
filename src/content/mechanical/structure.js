const structure = {
  id: 'structure',
  title: 'Structural Design',
  description: 'Materials, aluminum extrusion profiles, fasteners, triangulation, and COTS vs. custom parts.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>Structural Design Fundamentals</h2>
        <p>The robot's frame must be stiff enough to keep mechanisms in alignment, strong enough to survive match impacts, and light enough to leave weight budget for motors and game piece mechanisms. These requirements are always in tension with each other.</p>
        <p>The good news: FRC has converged on a set of materials and construction techniques that reliably produce competitive robots. Understanding <em>why</em> these techniques work will help you apply them correctly and recognize when rules should be broken.</p>
        <h2>Common Materials</h2>
        <h3>6061-T6 Aluminum</h3>
        <p>The workhorse material of FRC. 6061-T6 is a heat-treated aluminum alloy with an excellent strength-to-weight ratio, good machinability, and relatively low cost. Almost every FRC tube, bracket, and plate is 6061 aluminum unless there's a specific reason to use something else.</p>
        <p>Common stock forms used in FRC:</p>
        <ul>
          <li><strong>Rectangular tube</strong> (2×1×⅛", 1×1×⅛") — the primary frame member</li>
          <li><strong>Aluminum plate</strong> (⅛" or ¼") — gussets, motor mounts, mechanism plates</li>
          <li><strong>Angle</strong> — brackets where tube is overkill</li>
        </ul>
      `,
    },
    {
      type: 'table',
      headers: ['Material', 'Density', 'Yield Strength', 'Typical Use'],
      rows: [
        ['6061-T6 Aluminum', '0.098 lb/in³', '~40,000 psi', 'Frame tubes, gussets, most structural parts'],
        ['Polycarbonate (Lexan)', '0.043 lb/in³', '~9,000 psi', 'Panel covers, intake guards, light-duty plates'],
        ['HDPE', '0.035 lb/in³', '~3,600 psi', 'Bumper backing, low-friction slides, spacers'],
        ['Steel (1018)', '0.284 lb/in³', '~53,800 psi', 'High-stress shafts, gears — used sparingly due to weight'],
        ['Carbon Fiber', '~0.065 lb/in³', 'Very high (varies)', 'High-performance teams; expensive, requires specialized tooling'],
      ],
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/frc-control-system-layout-rev.svg',
      alt: 'FRC robot control system layout showing aluminum frame and component placement',
      caption: 'Full FRC control system layout. The aluminum tube frame provides the structural backbone that all electronics and mechanisms mount to.',
      size: 'full',
    },
    {
      type: 'quiz',
      id: 'mech-struct-q1',
      question: 'Why is 6061-T6 aluminum the dominant structural material in FRC rather than steel, which is stronger per unit cross-section?',
      options: [
        'Steel is not allowed under FRC rules',
        'Aluminum is much easier to source from hardware stores',
        'Aluminum\'s superior strength-to-weight ratio lets teams achieve the same structural performance at roughly one-third the weight of steel',
        'Aluminum does not rust, which is important for a competition robot',
      ],
      correctIndex: 2,
      explanation: 'Steel is about 3× denser than aluminum but only 1.3–1.5× stronger. So for the same weight, aluminum gives you a larger, stiffer structure. In FRC where the robot must be under 125 lbs (or other per-game limits), maximizing structural performance per pound is critical. Steel is still used for high-stress shafts and gears, but for frames and large structural members, aluminum almost always wins the weight budget argument.',
    },
    {
      type: 'text',
      html: `
        <h2>Aluminum Extrusion Profiles</h2>
        <p>Structural aluminum tube in FRC comes in standard cross-sections. Choosing the right profile is the first decision in frame design:</p>
        <h3>2×1" Rectangular Tube</h3>
        <p>The standard main frame member. The 2-inch face provides excellent stiffness against bending loads (like a robot lifting a heavy mechanism), and 1-inch width keeps weight manageable. This is what most FRC drivetrains and main chassis rails are made of.</p>
        <h3>1×1" Square Tube</h3>
        <p>Used for lighter superstructure members, inner frame reinforcement, and mechanism arms where 2×1 would be overkill. Much lighter but significantly less stiff in bending.</p>
        <h3>WCP/MCC Versaframe / 1×2 with Pocketing</h3>
        <p>Many teams use CNC-pocketed tube — material is removed in non-critical regions to reduce weight while preserving stiffness where it matters. This is common on arms and elevator stages.</p>
      `,
    },
    {
      type: 'callout',
      variant: 'info',
      html: '<strong>Orientation matters:</strong> A 2×1 tube is much stiffer when the 2-inch face is perpendicular to the load (like a floor joist). If you orient the 1-inch face toward the load, you lose most of the stiffness advantage. Always think about which way the load acts before choosing tube orientation.',
    },
    {
      type: 'text',
      html: `
        <h2>Fasteners: Rivets vs. Bolts</h2>
        <p>Joining aluminum structure is done primarily with <strong>pop rivets</strong> or <strong>bolts</strong>. Each has a specific role:</p>
        <h3>Pop Rivets (Blind Rivets)</h3>
        <p>The fastest assembly method. A rivet gun inserts and sets the rivet from one side only — you do not need access to both sides. Rivets are shear-loaded (the joint resists forces perpendicular to the rivet axis), and are excellent for permanent gusset-to-tube connections.</p>
        <p>Limitation: rivets are not removable without drilling them out. Never rivet anything that might need to be replaced during competition.</p>
        <h3>Bolts</h3>
        <p>Used anywhere the joint might need to be disassembled: motor mounts, wheel bearings, mechanism attachments, and anywhere you want to be able to pit-repair quickly. Bolts can also carry tension loads (pulling the joint apart) that rivets cannot.</p>
        <p>Always use a <strong>nyloc nut</strong> (nylon-insert locking nut) or thread-locking compound (Loctite Blue/243) on bolts that experience vibration. Bolts backed out by vibration cause match-ending failures.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/insulate-REV.jpg',
      alt: 'Robot frame with electronics mounted, showing aluminum tube construction',
      caption: 'Electronics mounted to an aluminum tube frame. The 2×1" rectangular tube members are connected at corners with gusset plates and rivets.',
      size: 'medium',
    },
    {
      type: 'quiz',
      id: 'mech-struct-q2',
      question: 'You are attaching a gusset plate to the main chassis tubes. The gusset will never need to come off. Which fastener method is best?',
      options: [
        'Bolts — they can be removed if needed',
        'Pop rivets — faster assembly and adequate for permanent shear-loaded joints',
        'Welding — strongest possible joint',
        'Adhesive — lightest option',
      ],
      correctIndex: 1,
      explanation: 'Pop rivets are the correct choice for permanent gusset-to-tube connections. They are faster to install than bolts, require access from only one side (useful inside a hollow tube), and are plenty strong for shear-loaded frame joints. Welding is not accessible to most teams and is generally not necessary for tube frames. Adhesive alone is not reliable under competition impacts.',
    },
    {
      type: 'text',
      html: `
        <h2>Triangulation</h2>
        <p><strong>Triangles are the strongest shape in structural engineering.</strong> A triangle is the only polygon that cannot deform without changing the length of its sides. A rectangle, by contrast, can become a parallelogram — it has a rotation degree of freedom at every corner.</p>
        <p>In practice: when you need a frame to resist twisting or racking (parallelogram deformation), add diagonal members to create triangles. Gussets at corners work by effectively shortening the diagonal and converting corner forces into tension and compression rather than bending.</p>
        <p>On a robot, the biggest structural failure modes are:</p>
        <ul>
          <li><strong>Chassis flex</strong> — the frame racking, which misaligns drivetrains and mechanisms</li>
          <li><strong>Mechanism drift</strong> — a pivot or arm mounting that flexes under load, causing the mechanism to miss targets</li>
        </ul>
        <p>Both are fixed by adding triangulation or gussets to the appropriate location.</p>
      `,
    },
    {
      type: 'quiz',
      id: 'mech-struct-q3',
      question: 'Your robot\'s shooter arm is mounted to a single vertical tube and you notice it wobbles left-right by about 5 mm during operation, causing inconsistent shots. What structural fix addresses this?',
      options: [
        'Add a second motor to the arm to overpower the wobble',
        'Replace the mounting tube with a thicker one',
        'Add a diagonal brace or gusset from the arm mounting point to an adjacent frame member to triangulate the joint',
        'Add rubber bumpers to the arm to absorb the oscillation',
      ],
      correctIndex: 2,
      explanation: 'Lateral wobble at a mechanism mount is a classic triangulation problem. The single vertical tube can flex side-to-side (it has a degree of freedom in that direction). Adding a diagonal brace to a second frame member creates a triangle, which eliminates that degree of freedom. A thicker tube improves stiffness but often adds weight without fixing the fundamental structural problem. This fix is also fast and light.',
    },
    {
      type: 'text',
      html: `
        <h2>COTS vs. Custom Parts</h2>
        <p><strong>COTS (Commercial Off The Shelf)</strong> parts are pre-built components purchased from vendors like AndyMark, WCP, REV, or VEXpro. Examples: gearboxes, wheels, swerve modules, elevator kits.</p>
        <p>The build vs. buy decision is one of the most important a team makes each season:</p>
        <h3>When to use COTS</h3>
        <ul>
          <li>When the COTS part solves the problem well enough</li>
          <li>When custom manufacturing the part would take significant time</li>
          <li>When the part is well-tested and reliable (e.g., proven swerve modules)</li>
          <li>When your team lacks manufacturing capability for that part type</li>
        </ul>
        <h3>When to make custom parts</h3>
        <ul>
          <li>When no COTS part fits the mechanical constraint</li>
          <li>When weight savings justify the manufacturing time</li>
          <li>When the custom part is significantly simpler than the available COTS options</li>
        </ul>
      `,
    },
    {
      type: 'callout',
      variant: 'tip',
      html: '<strong>Design rule of thumb:</strong> COTS first, custom only when necessary. The best FRC teams are not the ones that make the most custom parts — they are the ones that spend their limited build time on the mechanisms that actually differentiate them in the game. A COTS gearbox that works is always better than a custom one that delays the build by two weeks.',
    },
    {
      type: 'quiz',
      id: 'mech-struct-q4',
      question: 'With 3 weeks left in build season, your team needs a reliable elevator. A COTS elevator kit costs $250 and takes 2 days to assemble. Designing and machining a custom elevator would take an estimated 2 weeks. Which approach is better and why?',
      options: [
        'Custom — it will be lighter and fit the robot better',
        'COTS — it is proven, faster to implement, and leaves 2.5 weeks for software and other mechanisms',
        'COTS — custom parts are not allowed in the last 3 weeks of build season',
        'Custom — COTS parts always add unnecessary weight',
      ],
      correctIndex: 1,
      explanation: 'This is exactly the scenario where COTS is the right call. With 3 weeks left, spending 2 weeks on manufacturing is a very high-risk strategy that leaves almost no time for software, testing, or iteration. The $250 COTS kit saves 12 days of build time, is proven to work, and likely saves the team from arriving at competition with an untested mechanism. Build time is the most constrained resource in FRC.',
    },
  ],
}

export default structure
