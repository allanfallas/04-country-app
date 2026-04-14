import { CountryMapper } from './../country/mappers/country.mapper';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../country/interfaces/res-country.interface';
import { Country } from '../country/interfaces/country.interface';
import { Region } from '../country/models/regions';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);

  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountries = new Map<string, Country[]>();
  private queryCacheRegions = new Map<string, Country[]>();

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  searchByRegion(region: string): Observable<Country[]> {
    region = region.toLowerCase();

    if (this.queryCacheRegions.has(region)) {
      return of(this.queryCacheRegions.get(region) ?? [])
    }
    const url = `${API_URL}/region/${region}`;

    return this.http.get<RESTCountry[]>(url).pipe(
      map((data) => {
        return CountryMapper.mapCountryRestListToCountryList(data);
      }),
      tap((countries) => this.queryCacheRegions.set(region, countries)),
      catchError(errror => {
        return throwError(() => new Error('No hay valores con esos parametros'))
      })
    );
  }



  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if (this.queryCacheCapital.has(query)) {
      return of(this.queryCacheCapital.get(query) ?? [])
    }

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`).pipe(
      map((data) => {
        return CountryMapper.mapCountryRestListToCountryList(data);
      }),
      tap((countries) => this.queryCacheCapital.set(query, countries)),
      catchError(errror => {
        return throwError(() => new Error('No hay valores con esos parametros'))
      })
    );
  }

  searchByCapital(query: string): Observable<Country[]> {

    query = query.toLowerCase();


    if (this.queryCacheCountries.has(query)) {
      return of(this.queryCacheCountries.get(query) ?? [])
    }

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`).pipe(
      map((data) => {
        return CountryMapper.mapCountryRestListToCountryList(data);
      }),
      tap((countries) => this.queryCacheCountries.set(query, countries)),
      delay(300),
      catchError(errror => {
        return throwError(() => new Error('No hay valores con esos parametros'))
      })
    );
  }


  searchCountryByAlphaCode(code: string): Observable<Country[]> {
    code = code.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/alpha/${code}`).pipe(
      map((data) => {
        return CountryMapper.mapCountryRestListToCountryList(data);
      }),
      catchError(errror => {
        return throwError(() => new Error(`No existe un pais con el codigo ${code}`))
      })
    );
  }

}
