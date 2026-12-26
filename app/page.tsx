import EarlyActs from '@/components/EarlyActs'
import Eras from '@/components/Eras'
import FullBleed from '@/components/FullBleed'
import Hero from '@/components/Hero'
import Next from '@/components/Next'
import People from '@/components/People'
import Praise from '@/components/Praise'
import Story from '@/components/Story'
import { photos } from '@/content/leefest'

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Story />
        <Eras />
        <FullBleed photo={photos.fireworks2017} />
        <EarlyActs />
        <Praise />
        <People />
      </main>
      <Next />
    </>
  )
}
