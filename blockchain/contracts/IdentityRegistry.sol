// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
contract IdentityRegistry {
    struct Identity { bytes32 identityHash; uint256 registeredAt; bool isVerified; bool active; }
    mapping(address=>Identity) private identities;
    mapping(address=>bool) public verifiers;
    address public owner;
    event IdentityRegistered(address indexed user,bytes32 indexed identityHash,uint256 timestamp);
    event IdentityVerified(address indexed user,address indexed verifier);
    event IdentityRevoked(address indexed user,address indexed verifier);
    event VerifierUpdated(address indexed verifier,bool status);
    modifier onlyOwner(){require(msg.sender==owner,"Not owner");_;}
    modifier onlyVerifier(){require(verifiers[msg.sender]||msg.sender==owner,"Not verifier");_;}
    constructor(){owner=msg.sender;verifiers[msg.sender]=true;}
    function registerIdentity(bytes32 h) external {require(h!=bytes32(0),"Invalid hash");identities[msg.sender]=Identity(h,block.timestamp,false,true);emit IdentityRegistered(msg.sender,h,block.timestamp);}
    function verifyIdentity(address user) external onlyVerifier {require(identities[user].active,"No active identity");identities[user].isVerified=true;emit IdentityVerified(user,msg.sender);}
    function revokeIdentity(address user) external onlyVerifier {require(identities[user].active,"No active identity");identities[user].active=false;identities[user].isVerified=false;emit IdentityRevoked(user,msg.sender);}
    function checkIdentity(address user,bytes32 h) external view returns(bool){return identities[user].active&&identities[user].identityHash==h;}
    function getIdentity(address user) external view returns(bytes32,uint256,bool,bool){Identity memory x=identities[user];return(x.identityHash,x.registeredAt,x.isVerified,x.active);}
    function setVerifier(address v,bool status) external onlyOwner {verifiers[v]=status;emit VerifierUpdated(v,status);}
}
