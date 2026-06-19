import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';
import { catchError, map, Observable, of } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class PwnedPasswordChecker {
  // constructor
  constructor(private http: HttpClient) { }

  // generate sha-1 hash for password
  sha1(password: string): string {
    return CryptoJS.SHA1(password).toString(CryptoJS.enc.Hex)
      .toUpperCase();

  }

  getHasPrefix(hash: string): string {
    return hash.slice(0, 5);
  }

  // extract suffix(remainig characters) from hash
  getHashSuffix(hash: string): string {
    return hash.slice(5)
  }
  

  queryPwnedPasswordApi(hashPrefix: string): Observable<string> {
    return this.http
      .get(`https://api.pwnedpasswords.com/range/${hashPrefix}`,
        { responseType: 'text' });
  }

  // check password
  checkPassword(password:string):Observable<boolean | 'error'>{
    if(!password) return of(false);
      
    // generate sha-1 hash
    const hash = this.sha1(password);
    // get prefix
    const prefix = this.getHasPrefix(hash);
    // get suffix
    const suffix = this.getHashSuffix(hash);
    // query pwned
    return this.queryPwnedPasswordApi(prefix).pipe(
      map((response) => this.isPwned(response, suffix)),
      catchError(() => of('error' as const))
    );
  }

  private isPwned(response: string, suffix: string): boolean {
    const hashes = response.split('\n');
    return hashes.some((hash) => hash.startsWith(suffix));
  }

}
