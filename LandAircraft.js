"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LandAircraft = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const BusyRegistry_1 = require("@civ-clone/core-unit/BusyRegistry");
const Move_1 = require("@civ-clone/base-unit-action-move/Move");
const Moved_1 = require("@civ-clone/core-unit/Rules/Moved");
const Stowed_1 = require("@civ-clone/base-unit-action-embark/Busy/Stowed");
/**
 * Moves an aircraft onto a `Tile` where it can land, and ends its turn.
 *
 * With a `transport` (a Carrier, say), the aircraft is stowed aboard it and
 * marked `Stowed`, as `Embark` does for a unit boarding a ship. Without one (a
 * city, say), it just lands: nothing needs stowing.
 */
class LandAircraft extends Move_1.default {
    constructor(from, to, unit, transport = null, ruleRegistry = RuleRegistry_1.instance) {
        super(from, to, unit, ruleRegistry);
        this._transport = transport;
    }
    forUnit(unit) {
        return new LandAircraft(this.from(), this.to(), unit, this._transport, this.ruleRegistry());
    }
    perform() {
        if (!super.perform()) {
            return false;
        }
        if (this._transport !== null) {
            this._transport.stow(this.unit(), this.from());
            this.unit().setBusy(new Stowed_1.default());
        }
        // Landing ends the aircraft's turn.
        this.unit().moves().set(0);
        this.unit().setActive(false);
        // Again, as `Embark` does, so `Moved` rules see the aircraft landed.
        this.ruleRegistry().process(Moved_1.default, this.unit(), this);
        return true;
    }
    transport() {
        return this._transport;
    }
}
exports.LandAircraft = LandAircraft;
// `Stowed` is `Embark`'s, and `Embark` registers how to rebuild it when a save
// loads. Registering it here too (a `Map` set, so it is harmless to repeat)
// means an aircraft saved aboard a Carrier still loads when `Embark` itself
// is never imported.
BusyRegistry_1.instance.register(Stowed_1.default, () => new Stowed_1.default());
exports.default = LandAircraft;
//# sourceMappingURL=LandAircraft.js.map