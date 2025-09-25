import { useState } from "react";
import { formatName } from "../Utility/Utlity";
import useNav from "../Hooks/useNav";

export function MoveItem({ moves }) {
  const [selectedMoveData, setSelectedMoveData] = useState(null);
  const {gotoMove} = useNav();
  const handleSelect = (moveData) => {
    setSelectedMoveData(moveData);
  };

   return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Move List */}
      <div className="lg:w-1/3 max-h-96 overflow-y-auto border border-gray-400 rounded p-2">
        <ul className="space-y-1">
          {moves.map((moveData) => (
            <li key={moveData.move.name}>
              <button
                onClick={() => handleSelect(moveData)}
                className={`w-full text-left capitalize p-2 rounded hover:bg-gray-700 ${
                  selectedMoveData?.move.name === moveData.move.name ? "bg-gray-600 font-bold" : ""
                }`}
              >
                {moveData.move.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Selected Move Details */}
<div className="lg:w-2/3 max-h-96 overflow-y-auto border border-gray-400 rounded p-4 min-h-48">
  {selectedMoveData ? (
<div className="space-y-2 text-sm">
  <div className="flex justify-between items-center">
    <h2 className="text-lg font-semibold capitalize">{selectedMoveData.move.name}</h2>
    <button className="text-lg font-semibold capitalize bg-blue px-3 py-1 rounded text-white" onClick={()=>gotoMove(selectedMoveData.move.name)}>
      Full Info
    </button>
    </div>
      {selectedMoveData.version_group_details.map((v, i) => (
        <div key={i} className="border-t pt-2">
          <p><strong>Learn Method:</strong> {v.move_learn_method.name.replace(/-/g, " ")}</p>
          <p><strong>Level Learned At:</strong> {v.level_learned_at}</p>
          <p><strong>Version Group:</strong> {v.version_group.name.replace(/-/g, " ")}</p>
        </div>
      ))}
      <p className="text-gray-400 text-xs mt-2 italic">
        More details available from API: {selectedMoveData.move.url}
      </p>
    </div>
  ) : (
    <p className="text-gray-400 italic">Select a move to see its details.</p>
  )}
</div>

    </div>
  );
}