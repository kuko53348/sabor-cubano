# Radii: framework defaults stay as shipped

**What:** the framework's default widget radii are Card 12, Button/Input/Modal/
BottomSheet/SnackBar/Stepper 16, Accordion/Dropdown/Menu/CodeViewer 8,
Drawer/DrawerItem 24. App surfaces use 24, the shelf tile 20, thumbnails 20.

**Why:** 32 was tried across defaults and app surfaces on request, then the user
asked to go back ("pon el borde como antes"). So 32 is available in
`RADIUS_SCALE` but is not the default a screen gets.

**How to apply:** keep these values; do not raise the framework default again
without the user asking.
