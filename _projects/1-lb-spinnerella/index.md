---
layout: post
title: 1 lb Combat Robot - <i>Spinnerella</i>
subtitle: February 2026 - May 2026
description: Working in a team of 4, I helped design and build a 1-pound combat robot, focusing on electrical assembly, repairs, and safety supervision. This was my first semester with Berkeley Combat Robotics, as well as my first time building a combat robot.
skills: 
  - Soldering
  - Electromechanical Assembly
  - Multimeter
  - Hand and Power Tools 
  - Onshape (CAD)

main-image: /spinnerella2.jpg
---

<div style="margin-top: 10px; margin-bottom: 10px;">
{% include image-gallery.html images="spinnerella.jpg, fight.jpg" height="280" %}
</div>

Brief Design Review
---

<b>Sloped Armor</b>
 - Inspired by real-world sloped armor that deflects hits and increases effective thickness
 - Separate screw-on pieces for ease of replacement

<b>Vertical Spinner</b>
 - Uppercutting rotation flips opponents
 - Spun at 10,000 RPM, so safe handling mattered as much as the design
 - 100% infill for maximum density given competition's PLA material restriction


Electronics Assembly
---

After hours of splicing wires, soldering, and multimeter-validating connections, I assembled the entire electronics harness, including XT30 connectors, ring terminals, and 2 ESC boards, in a space of under 5 cubic inches.
The most challenging components to solder were the XT30 connectors and small PCB terminals, which were prone to bridging. I learned to use less solder than felt natural, aim for clean fillets with proper wetting, and check every joint for shorts with the multimeter before power-up.

My work contributed to successful tests of both drive and weapon systems, ensuring our robot was fully reliable and combat-ready well before competition day.

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="layout.png, soldering.png, soldering3.png, completed.png" height="400" %}
</div>


Safety First
---
A 10,000 RPM weapon and a LiPo battery can hurt someone on the bench, not just in the arena. I trained and directed our 4-member team on the power and radio connection sequence, so the weapon stayed locked until we were ready and nobody was ever near a live spinner.
<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="weaponlock.jpg, competition-safety.jpg" height="300" %}
</div>


Repairs Under Pressure
---
After suffering catastrophic damage to our armor and frame, and with the 10-minute inter-match clock ticking, we reassembled the entire drivetrain in a backup frame with spare armor plates and an experimental weapon designed by one of my teammates.

With no time to fix everything, we triaged by safety and load paths. Our one non-negotiable rule was to discard any housing piece that left the LiPo battery or electronics exposed. Next, we replaced structural parts where sheared fastener holes would throw off drivetrain alignment, and reused cosmetically chipped pieces, like our PLA top plate, that still had intact mounting points. Before heading back into the arena, we checked for pinched wires and ran a functional check on our test box to confirm the drive and weapon motors responded.
<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="damaged.png, repaired.png" height="300" %}
</div>


