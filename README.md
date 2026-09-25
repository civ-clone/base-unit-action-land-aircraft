# base-unit-action-land-aircraft

This package provides the `LandAircraft` `Action` for `Unit`s.

An aircraft that lands ends its turn. Landing on a transport (such as a
Carrier) also stows the aircraft aboard it and marks it `Stowed`, as `Embark`
does. Landing without a transport (such as in a city) only ends the turn.
