import EarlyActs from '@/components/EarlyActs'
import Film from '@/components/Film'
import FullBleed from '@/components/FullBleed'
import Gallery from '@/components/Gallery'
import Growth from '@/components/Growth'
import Hero from '@/components/Hero'
import Next from '@/components/Next'
import People from '@/components/People'
import Praise from '@/components/Praise'
import Story from '@/components/Story'
import Years from '@/components/Years'
import { photos } from '@/content/leefest'

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Story />
        <Growth />
        <FullBleed photo={photos.goldenStage} />
        <Years />
        <Film />
        <EarlyActs />
        <Gallery />
        <Praise />
        <People />
      </main>
      <Next />
    </>
  )
}
