import { useState } from "react";
import { formatName } from "../Utility/Utlity";
import useNav from "../Hooks/useNav";

export function HeldItem({ items }) {
  const [selectedItemData, setSelectedItemData] = useState(null);
  const { gotoItem } = useNav();
  const handleSelect = (itemData) => {
    setSelectedItemData(itemData);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Item List */}
      <div className="lg:w-1/3 max-h-96 overflow-y-auto border border-gray-400 rounded p-2">
        <ul className="space-y-1">
          {items.map((itemData) => (
            <li key={itemData.item.name}>
              <button
                onClick={() => handleSelect(itemData)}
                className={`w-full text-left capitalize p-2 rounded hover:bg-gray-700 ${
                  selectedItemData?.item.name === itemData.item.name
                    ? "bg-gray-600 font-bold"
                    : ""
                }`}
              >
                {itemData.item.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Selected Item Details */}
      <div className="lg:w-2/3 max-h-96 overflow-y-auto border border-gray-400 rounded p-4 min-h-48">
        {selectedItemData ? (
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold capitalize">
                {selectedItemData.item.name}
              </h2>
              <button
                className="text-lg font-semibold capitalize bg-blue px-3 py-1 rounded text-white"
                onClick={() => gotoItem(selectedItemData.item.name)}
              >
                Full Info
              </button>
            </div>
{selectedItemData?.version_details?.length > 0 && (
  <ul className="list-circle list-inside ml-4 text-sm text-gray-500 dark:text-gray-400 capitalize">
    {selectedItemData.version_details.map((vd) => (
      <li key={vd.version.name}>
        Rarity: {vd.rarity}% in {formatName(vd.version.name)}
      </li>
    ))}
  </ul>
)}
            <p className="text-gray-400 text-xs mt-2 italic">
              More details available from API: {selectedItemData.item.url}
            </p>
          </div>
        ) : (
          <p className="text-gray-400 italic">
            Select a item to see its details.
          </p>
        )}
      </div>
    </div>
  );
}
