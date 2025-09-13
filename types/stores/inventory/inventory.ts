import { QuestItem } from './quest-item'
import { ConsumableItem } from './consumable-item'

///
/// Sample plugin that define Iventory interface
/// To use it in your Player interface define a 
//Player {
//  inventory: Inventory
//}

export interface Inventory {
  quest_items: QuestItem[];
  consumables: ConsumableItem[];
}
