pragma circom 2.1.6;
// RESEARCH ONLY. Not production ZK.
template Reference(){ signal input age; signal output over18; over18 <== age >= 18; }
component main=Reference();
