import { BookIcon } from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const course = defineType({
  name: 'course',
  title: 'Math & Physics course',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({ name: 'title', title: 'Course title', type: 'string', validation: (rule) => rule.required().max(150) }),
    defineField({ name: 'slug', title: 'Page address', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: 'subject', title: 'Subject', type: 'string',
      options: { list: [{ title: 'Mathematics', value: 'Mathematics' }, { title: 'Physics', value: 'Physics' }, { title: 'Mathematics and Physics', value: 'Mathematics and Physics' }] },
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'level', title: 'Student level / grade range', type: 'string', validation: (rule) => rule.required().max(100) }),
    defineField({ name: 'curriculum', title: 'Curriculum or exam board', type: 'string', description: 'For example: US high-school, AP, IB, GCSE, A-level, or a named exam.', validation: (rule) => rule.required().max(120) }),
    defineField({ name: 'description', title: 'Course overview', type: 'text', rows: 4, validation: (rule) => rule.required().max(1000) }),
    defineField({ name: 'topics', title: 'Topics covered', type: 'array', of: [defineArrayMember({ type: 'string' })], description: 'Optional. Add topics after confirming the student’s current school syllabus.' }),
    defineField({ name: 'format', title: 'Lesson format', type: 'string', options: { list: [{ title: 'One-to-one online tuition', value: 'One-to-one online tuition' }, { title: 'Small-group online tuition', value: 'Small-group online tuition' }] }, validation: (rule) => rule.required() }),
    defineField({ name: 'meetingPlatform', title: 'Online meeting platform', type: 'string', description: 'For example: Google Meet or Zoom.' }),
    defineField({ name: 'sessionLength', title: 'Session length', type: 'string', description: 'For example: 60 minutes.' }),
    defineField({ name: 'totalHours', title: 'Total course hours', type: 'number', validation: (rule) => rule.min(1).max(1000) }),
    defineField({ name: 'weekdays', title: 'Available weekdays', type: 'array', of: [defineArrayMember({ type: 'string', options: { list: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] } })], initialValue: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], validation: (rule) => rule.min(1) }),
    defineField({ name: 'timeStart', title: 'Availability starts', type: 'string', description: '24-hour local time, for example 20:00. Leave blank until confirmed.' }),
    defineField({ name: 'timeEnd', title: 'Availability ends', type: 'string', description: '24-hour local time, for example 23:00. Leave blank until confirmed.' }),
    defineField({ name: 'timeZone', title: 'Timezone for availability', type: 'string', description: 'Use the teacher’s local time and name it clearly, for example India Standard Time (IST, UTC+5:30).', validation: (rule) => rule.required() }),
    defineField({ name: 'scheduleNote', title: 'Schedule note', type: 'string', description: 'Optional note when exact times are arranged individually.' }),
    defineField({ name: 'priceDisplay', title: 'Price and currency shown to students', type: 'string', description: 'Leave blank until the rate and currency are confirmed.' }),
    defineField({ name: 'language', title: 'Teaching language', type: 'string', initialValue: 'English' }),
    defineField({ name: 'image', title: 'Course image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Image description', type: 'string' })] }),
    defineField({ name: 'enquiryUrl', title: 'Enquiry or booking link', type: 'url', description: 'Optional. The site shows an email enquiry link if this is blank.', validation: (rule) => rule.uri({ scheme: ['https', 'mailto'], allowRelative: false }) }),
    defineField({ name: 'availability', title: 'Enrollment status', type: 'string', options: { list: [{ title: 'Accepting enquiries', value: 'Accepting enquiries' }, { title: 'Waitlist', value: 'Waitlist' }, { title: 'Coming soon', value: 'Coming soon' }] }, initialValue: 'Accepting enquiries', validation: (rule) => rule.required() }),
    defineField({ name: 'publishedAt', title: 'Listed since', type: 'datetime', initialValue: () => new Date().toISOString() })
  ],
  preview: { select: { title: 'title', subtitle: 'subject', media: 'image' } }
})
