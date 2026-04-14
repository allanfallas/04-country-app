import { Country } from './../interfaces/country.interface';
import { RESTCountry } from './../interfaces/res-country.interface';
export class CountryMapper {


    static mapCountryRestToCountry(countryREST: RESTCountry): Country {

        return {
            cca2: countryREST.cca2,
            flag: countryREST.fifa,
            flagSvg: countryREST.flags.svg,
            name: countryREST.translations['spa'].common,
            capital: countryREST.capital.toString(),
            population: countryREST.population
        }
    }

    static mapCountryRestListToCountryList(countryRESTList: RESTCountry[]): Country[] {
        return countryRESTList.map(this.mapCountryRestToCountry);
    }
}