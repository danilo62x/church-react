import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  CELL_GROUPS,
  EVENTS,
  MEMBERS,
  MINISTRIES,
  OFFERINGS,
  SCHEDULES,
} from '@/data/mock'
import type {
  CellGroup,
  ChurchEvent,
  Member,
  Ministry,
  Offering,
  Schedule,
} from '@/data/types'
import type { MemberFilters, OfferingFilters, ScheduleFilters } from '@/data/query'

let seq = 5000
const nextId = () => ++seq

interface ChurchState {
  members: Member[]
  cellGroups: CellGroup[]
  events: ChurchEvent[]
  ministries: Ministry[]
  offerings: Offering[]
  schedules: Schedule[]

  // Persisted filters
  memberFilters: MemberFilters
  offeringFilters: OfferingFilters
  scheduleFilters: ScheduleFilters
  setMemberFilters: (patch: Partial<MemberFilters>) => void
  setOfferingFilters: (patch: Partial<OfferingFilters>) => void
  setScheduleFilters: (patch: Partial<ScheduleFilters>) => void
  resetMemberFilters: () => void
  resetOfferingFilters: () => void
  resetScheduleFilters: () => void

  // Members
  addMember: (m: Omit<Member, 'id'>) => Member
  updateMember: (id: number, patch: Partial<Member>) => void
  removeMember: (id: number) => void

  // Events
  addEvent: (e: Omit<ChurchEvent, 'id' | 'attendance'>) => ChurchEvent
  updateEvent: (id: number, patch: Partial<ChurchEvent>) => void
  registerAttendance: (id: number, count: number) => void

  // Offerings
  addOffering: (o: Omit<Offering, 'id'>) => Offering

  // Schedules
  addSchedule: (s: Omit<Schedule, 'id'>) => Schedule
  toggleScheduleConfirmed: (id: number) => void

  reset: () => void
}

const DEFAULT_MEMBER_FILTERS: MemberFilters = { query: '', status: '', ministry: '', cellGroupId: null }
const DEFAULT_OFFERING_FILTERS: OfferingFilters = { query: '', type: '', period: 'all' }
const DEFAULT_SCHEDULE_FILTERS: ScheduleFilters = { ministry: '', query: '' }

export const useChurchStore = create<ChurchState>()(
  persist(
    (set, get) => ({
      members: MEMBERS,
      cellGroups: CELL_GROUPS,
      events: EVENTS,
      ministries: MINISTRIES,
      offerings: OFFERINGS,
      schedules: SCHEDULES,

      memberFilters: DEFAULT_MEMBER_FILTERS,
      offeringFilters: DEFAULT_OFFERING_FILTERS,
      scheduleFilters: DEFAULT_SCHEDULE_FILTERS,
      setMemberFilters(patch) {
        set({ memberFilters: { ...get().memberFilters, ...patch } })
      },
      setOfferingFilters(patch) {
        set({ offeringFilters: { ...get().offeringFilters, ...patch } })
      },
      setScheduleFilters(patch) {
        set({ scheduleFilters: { ...get().scheduleFilters, ...patch } })
      },
      resetMemberFilters() {
        set({ memberFilters: DEFAULT_MEMBER_FILTERS })
      },
      resetOfferingFilters() {
        set({ offeringFilters: DEFAULT_OFFERING_FILTERS })
      },
      resetScheduleFilters() {
        set({ scheduleFilters: DEFAULT_SCHEDULE_FILTERS })
      },

      addMember(m) {
        const id = nextId()
        const member: Member = { ...m, id }
        set({ members: [member, ...get().members] })
        return member
      },
      updateMember(id, patch) {
        set({ members: get().members.map((m) => (m.id === id ? { ...m, ...patch } : m)) })
      },
      removeMember(id) {
        set({ members: get().members.filter((m) => m.id !== id) })
      },

      addEvent(e) {
        const id = nextId()
        const event: ChurchEvent = { ...e, id, attendance: 0 }
        set({ events: [event, ...get().events] })
        return event
      },
      updateEvent(id, patch) {
        set({ events: get().events.map((e) => (e.id === id ? { ...e, ...patch } : e)) })
      },
      registerAttendance(id, count) {
        set({ events: get().events.map((e) => (e.id === id ? { ...e, attendance: count } : e)) })
      },

      addOffering(o) {
        const id = nextId()
        const offering: Offering = { ...o, id }
        set({ offerings: [offering, ...get().offerings] })
        return offering
      },

      addSchedule(s) {
        const id = nextId()
        const schedule: Schedule = { ...s, id }
        set({ schedules: [schedule, ...get().schedules] })
        return schedule
      },
      toggleScheduleConfirmed(id) {
        set({ schedules: get().schedules.map((s) => (s.id === id ? { ...s, confirmed: !s.confirmed } : s)) })
      },

      reset() {
        set({
          members: MEMBERS,
          cellGroups: CELL_GROUPS,
          events: EVENTS,
          ministries: MINISTRIES,
          offerings: OFFERINGS,
          schedules: SCHEDULES,
          memberFilters: DEFAULT_MEMBER_FILTERS,
          offeringFilters: DEFAULT_OFFERING_FILTERS,
          scheduleFilters: DEFAULT_SCHEDULE_FILTERS,
        })
      },
    }),
    {
      name: 'ch-church',
      partialize: (s) => ({
        members: s.members,
        cellGroups: s.cellGroups,
        events: s.events,
        ministries: s.ministries,
        offerings: s.offerings,
        schedules: s.schedules,
        memberFilters: s.memberFilters,
        offeringFilters: s.offeringFilters,
        scheduleFilters: s.scheduleFilters,
      }),
    }
  )
)
