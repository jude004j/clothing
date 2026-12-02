const fallbackImage = '/images/photo-1521572163474-6864f9cf17ab.webp'

const localImageIds = [
  'photo-1441984904996-e0b6ba687e04',
  'photo-1489987707025-afc232f7ea0f',
  'photo-1503341504253-dff4815485f1',
  'photo-1503342217505-b0a15ec3261c',
  'photo-1515886657613-9f3515b0c78f',
  'photo-1521572163474-6864f9cf17ab',
  'photo-1523381210434-271e8be1f52b',
  'photo-1529139574466-a303027c1d8b',
  'photo-1529374255404-311a2a4f1fd9',
  'photo-1550684376-efcbd6e3f031',
  'photo-1556905055-8f358a7a47b2',
  'photo-1562157873-818bc0726f68',
  'photo-1571945153237-4929e783af4a',
  'photo-1576566588028-4147f3842f27',
  'photo-1579783902614-a3fb3927b6a5',
  'photo-1581655353564-df123a1eb820',
  'photo-1583743814966-8936f5b7be1a',
  'photo-1596755094514-f87e34085b2c',
  'photo-1618005182384-a83a8bd57fbe',
  'photo-1618354691373-d851c5c3a990',
]

const imageMap = Object.fromEntries(
  localImageIds.map((id) => [id, `/images/${id}.webp`]),
)

imageMap['photo-1554568218-0da13fd6ed46'] = imageMap['photo-1503342217505-b0a15ec3261c']
imageMap['photo-1618354691438-25bc045586c5'] = imageMap['photo-1581655353564-df123a1eb820']
imageMap['photo-1622445275463-afa002ab453a'] = imageMap['photo-1571945153237-4929e783af4a']

export function imageFor(id) {
  return imageMap[id] || fallbackImage
}

export const FALLBACK_IMAGE = fallbackImage