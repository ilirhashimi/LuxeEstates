import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import { Button, MenuItem, TextField } from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { dealTypes, propertyTypes } from '@/entities/property/model/types'
import type { Property } from '@/entities/property/model/types'

type HeroSearchProps = {
  properties: Property[]
}

export function HeroSearch({ properties }: HeroSearchProps) {
  const navigate = useNavigate()
  const cities = useMemo(
    () => [...new Set(properties.map((property) => property.location.city))].sort(),
    [properties],
  )
  const [city, setCity] = useState('all')
  const [propertyType, setPropertyType] = useState('all')
  const [dealType, setDealType] = useState('all')

  const handleSearch = () => {
    const params = new URLSearchParams()

    if (city !== 'all') {
      params.set('city', city)
    }

    if (propertyType !== 'all') {
      params.set('propertyType', propertyType)
    }

    if (dealType !== 'all') {
      params.set('dealType', dealType)
    }

    navigate(`/listing?${params.toString()}`)
  }

  return (
    <div className="surface-card max-w-4xl rounded-[32px] p-4 md:p-5">
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
        <TextField select label="City" value={city} onChange={(event) => setCity(event.target.value)}>
          <MenuItem value="all">All cities</MenuItem>
          {cities.map((cityOption) => (
            <MenuItem key={cityOption} value={cityOption}>
              {cityOption}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Property type"
          value={propertyType}
          onChange={(event) => setPropertyType(event.target.value)}
        >
          <MenuItem value="all">All types</MenuItem>
          {propertyTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </TextField>
        <TextField select label="Deal type" value={dealType} onChange={(event) => setDealType(event.target.value)}>
          <MenuItem value="all">All deals</MenuItem>
          {dealTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </TextField>
        <Button
          className="rounded-[20px]"
          startIcon={<SearchRoundedIcon />}
          variant="contained"
          onClick={handleSearch}
        >
          Search
        </Button>
      </div>
    </div>
  )
}
