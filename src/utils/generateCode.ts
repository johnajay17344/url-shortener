import crypto from "crypto"

export function generateCode(){
        const byte = crypto.randomBytes(4);
        return byte.toString('hex'); 
};


