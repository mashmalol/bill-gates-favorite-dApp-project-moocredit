// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MooCredits is ERC1155, Ownable {
    uint256 private _nextBatchId;

    struct FartBatch {
        string farmName;
        uint256 collectionDate;
        string cowBreed;
        uint256 methaneOffsetKg;
        uint256 totalCredits;
    }

    mapping(uint256 => FartBatch) private _fartBatches;

    event BatchRegistered(
        uint256 indexed batchId,
        string farmName,
        uint256 collectionDate,
        uint256 creditsMinted,
        address indexed registrar
    );

    constructor() ERC1155("https://moocredits.example/{id}") Ownable(msg.sender) {}

    // Register a new batch of methane credits
    function registerFartBatch(
        string memory farmName,
        uint256 collectionDate,
        string memory cowBreed,
        uint256 methaneOffsetKg
    ) external onlyOwner {
        require(methaneOffsetKg > 0, "Must offset some methane!");
        uint256 batchId = _nextBatchId++;
        uint256 credits = methaneOffsetKg / 10; // 1 credit per 10kg CH4

        _fartBatches[batchId] = FartBatch({
            farmName: farmName,
            collectionDate: collectionDate,
            cowBreed: cowBreed,
            methaneOffsetKg: methaneOffsetKg,
            totalCredits: credits
        });

        _mint(msg.sender, batchId, credits, "");
        emit BatchRegistered(batchId, farmName, collectionDate, credits, msg.sender);
    }

    // Get details about a fart batch
    function getFartBatch(uint256 batchId)
        external
        view
        returns (FartBatch memory)
    {
        return _fartBatches[batchId];
    }

    // Override URI to include metadata
    function uri(uint256 batchId) public view override returns (string memory) {
        return
            string(
                abi.encodePacked(
                    super.uri(batchId),
                    "#metadata=",
                    _encodeBatchMetadata(batchId)
                )
            );
    }

    function _encodeBatchMetadata(uint256 batchId) private view returns (string memory) {
        FartBatch memory batch = _fartBatches[batchId];
        return
            string(
                abi.encodePacked(
                    "{",
                    "\"farm\":\"", batch.farmName, "\",",
                    "\"date\":", _uint2str(batch.collectionDate), ",",
                    "\"breed\":\"", batch.cowBreed, "\",",
                    "\"methaneOffsetKg\":", _uint2str(batch.methaneOffsetKg), ",",
                    "\"creditsIssued\":", _uint2str(batch.totalCredits),
                    "}"
                )
            );
    }

    function _uint2str(uint256 i) private pure returns (string memory) {
        if (i == 0) return "0";
        uint256 j = i;
        uint256 length;
        while (j != 0) {
            length++;
            j /= 10;
        }
        bytes memory buffer = new bytes(length);
        while (i != 0) {
            length--;
            buffer[length] = bytes1(uint8(48 + i % 10));
            i /= 10;
        }
        return string(buffer);
    }
}
