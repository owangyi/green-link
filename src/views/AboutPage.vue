<template>
  <div class="min-h-screen bg-white">
    <ConnectSection />
    <MissionSection />
    <ValuesSection />
    <LeadershipSection />
  </div>
</template>

<script>
import ConnectSection from '../components/ConnectSection.vue'
import MissionSection from '../components/MissionSection.vue'
import ValuesSection from '../components/ValuesSection.vue'
import LeadershipSection from '../components/LeadershipSection.vue'

export default {
  name: 'AboutPage',
  components: {
    ConnectSection,
    MissionSection,
    ValuesSection,
    LeadershipSection,
  },
}
</script>
