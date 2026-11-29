import jwt from 'jsonwebtoken';
import fs from 'node:fs';
import path from 'node:path';

const privateKey = fs.readFileSync(
  path.resolve(process.cwd(), 'keys/private.pem'),
  'utf8'
);

const publicKey = fs.readFileSync(
  path.resolve(process.cwd(), 'keys/public.pem'),
  'utf8'
);


function signJwt(object: Object, options?: jwt.SignOptions | undefined): string {
  return jwt.sign(object, privateKey, {
    ...options,
    algorithm: "RS256",
  });
}

function verifyJwt(token: string) {
  try {
    const decoded = jwt.verify(token, publicKey);
    return {
      valid: true,
      expired: false,
      decoded,
    }
  } catch (e) {
    const expired = e instanceof jwt.TokenExpiredError;
    return {
      valid: false,
      expired,
      decoded: null,
    }
  }
}

export {signJwt, verifyJwt};