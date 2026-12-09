import { city01 } from './cities/city-01'
import { city02 } from './cities/city-02'
import { city03 } from './cities/city-03'
import { city04 } from './cities/city-04'
import { city05 } from './cities/city-05'
import { city06 } from './cities/city-06'
import { city07 } from './cities/city-07'
import { city08 } from './cities/city-08'
import { city09 } from './cities/city-09'
import { city10 } from './cities/city-10'

export const cities = [city01, city02, city03, city04, city05, city06, city07, city08, city09, city10]

export function placeCount(): number {
  return cities.reduce((total, places) => total + places.length, 0)
}
