## How to digitize an image for embroidery

The word image covers four very different things, and each needs a different plan.

### A flat logo or clip art

This is the easiest case. Flat colors and bold shapes translate directly into fills and satin. Clean it up, reduce the colors, and digitize.

### A hand drawing or scanned sketch

Pencil and ink drawings are bitmaps with soft edges and uneven lines. Trace them into clean shapes first. Ink/Stitch's guidance for bitmaps is to simplify the image in a raster editor before tracing, trace it with a bitmap trace command, simplify the resulting paths, and then clean up tiny fragments <Cite id="C0630" />. The reason is that every speck in the artwork becomes a separate stitch object, and every object adds trims, knots and jumps.

When you trace, aim for confident shapes with thick enough lines. If you draw something yourself, draw it fatter and simpler than you think necessary, because embroidery cannot reproduce a fine pen line.

### A photograph

A photo has thousands of colors and soft gradients, and thread cannot reproduce that. Some programs include photo-style tools that use many thread colors or a single stylized texture. Hatch lists Color PhotoStitch, Reef PhotoStitch and PhotoFlash as digitizer-only photo tools <Cite id="C0638" />. Brother's PE-DESIGN 11 includes a Photostitch feature <Cite id="C0643" />. The results are an interpretation of the photo in thread, not a copy of it. Use a photo with strong contrast, simple background and a clear subject, and set your expectations to "stitched portrait", not "printed photograph".

If the photo matters, consider an outside digitizer. If it is just for fun, try the photo tool and see what you get.

### A scan of a vintage embroidery, a child's drawing, or a monogram

Treat these as a drawing: simplify and trace first. Keep the charm. Resist the urge to tidy a child's drawing so much that it loses what made it special.

### Remove the background

Whatever the source, decide what is background. The Bernina tutorial, for instance, assigns a color to omit so the white background is not stitched <Cite id="C0640" />. Stitching a background rectangle around a logo is one of the commonest beginner errors, and it wastes thread and makes the item stiff.

### Reduce the colors

Fewer colors means fewer thread changes. Hatch notes that reducing colors before digitizing cuts thread changes, which matters most on single-needle machines <Cite id="C0637" />. Home machines usually have one needle, and Wikipedia says you change thread colors yourself during a multi-color design <Cite id="C0220" />, so a six-color logo means five stops. Fewer colors also means fewer small stitch segments, which matters for the reason the University of Illinois tutorial gives <Cite id="C0639" />. If you have a thread color converter handy, the <Tool name="thread-color-converter" /> can help match the artwork's colors to thread you own.

### Vector or bitmap: which do you really need?

You can digitize from either, but vectors give the software exact shapes to work with <Cite id="C0641" />. In the Bernina tutorial the program accepts EPS for vector art and JPEG for raster images <Cite id="C0640" />, so you are not blocked without a vector. You are just doing more cleanup.

## Stitch order, color changes and trims

### Stitch order

The sequence is part of the design. A good order has these features:

- **Big background shapes first, details last.** Shapes stitched later sit on top. If a fill is sewn after its outline, the fill can cover the outline's edge.
- **Few jumps.** Moving from one distant object to another creates long threads that you must trim by hand or that the machine trims.
- **Same-color objects together.** On a one-needle machine, every color change means stopping and re-threading. A feature such as Brother's Intelligent Color Sort groups areas sharing one color for this reason <Cite id="C0643" />.
- **Fills before satin borders, satin borders before small text.**

### Jump stitches and trims

A jump stitch is a stretch of thread carried from one part of the design to another without sewing into the fabric. Ink/Stitch explains that a trim command cuts the thread after an object, mainly to prevent long jump stitches and spare you trimming by hand, but that not all home machines can trim within a color block <Cite id="C0635" />. It also advises minimizing cuts and improving the routing first <Cite id="C0635" />. For a home user: if your machine does not trim, plan the order so jumps are short and land where the next stitches will cover them, and keep a pair of small scissors by the machine.

### Lock stitches

Lock stitches are tiny stitches that tie off the thread at the start and end of a section so it does not unravel <Cite id="C0617" />. Programs add them for you. Too many of them, on a design with many tiny objects, make a lump. Another reason to delete tiny specks.

## Saving the file: formats and compatibility

Each machine brand reads certain formats. Wikipedia lists PES for Brother and Baby Lock, DST for Tajima, Brother and others, JEF for Janome and VP3 for Pfaff and Husqvarna Viking, and says the list is incomplete <Cite id="C0502" />. Ink/Stitch says many machines accept DST and that some Brother models work better with PES <Cite id="C0631" />. Check the format notes for your machine and your program before you rely on any of them.

Points to remember:

1. **Check your machine's manual** for the formats it reads, and how it receives files (USB, wireless or card). Our [how to start embroidery](/how-to-start-embroidery/) guide notes that some newer machines take designs wirelessly and lack a USB port.
2. **Save two files.** One is the machine format. The other is the editable working file your software uses. Ink/Stitch recommends keeping an SVG copy so you can reopen and adjust the design later <Cite id="C0631" />.
3. **Test the file on the machine** before you assume the format is fine.
4. **Convert with care.** Converting from one machine format to another can lose information, such as the stitch types, because the formats are mostly machine commands <Cite id="C0503" />. Convert back to editable form only if your software supports it, and keep the original.
