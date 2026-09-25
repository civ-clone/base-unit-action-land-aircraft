import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import { ITransport } from '@civ-clone/core-unit-transport/Transport';
import Move from '@civ-clone/base-unit-action-move/Move';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
/**
 * Moves an aircraft onto a `Tile` where it can land, and ends its turn.
 *
 * With a `transport` (a Carrier, say), the aircraft is stowed aboard it and
 * marked `Stowed`, as `Embark` does for a unit boarding a ship. Without one (a
 * city, say), it just lands: nothing needs stowing.
 */
export declare class LandAircraft extends Move {
  private _transport;
  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    transport?: ITransport | null,
    ruleRegistry?: RuleRegistry
  );
  forUnit(unit: Unit): Action;
  perform(): boolean;
  transport(): ITransport | null;
}
export default LandAircraft;
