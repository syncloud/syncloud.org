import { describe, it, expect } from 'vitest'
import { mount, shallowMount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'
import en from '../src/locales/en.json'
import Index from '../src/views/Index.vue'
import Faq from '../src/views/Faq.vue'
import NotFound from '../src/views/NotFound.vue'
import Privacy from '../src/views/Privacy.vue'
import MoodPrivacy from '../src/views/MoodPrivacy.vue'

const i18n = createI18n({ legacy: false, locale: 'en', messages: { en } })

const RouterLinkStub = { template: '<a><slot /></a>' }

const RouterLinkTarget = { props: ['to'], template: '<a :href="to"><slot /></a>' }

describe('views render', () => {
  it('Index shows the hero title and carousel', () => {
    const wrapper = mount(Index, {
      global: {
        plugins: [i18n, createPinia()],
        stubs: { RouterLink: RouterLinkStub, 'i18n-t': true }
      }
    })
    expect(wrapper.text()).toContain(en.index.hero_title)
    expect(wrapper.find('[data-testid="carousel"]').exists()).toBe(true)
  })

  it('Faq toggles an answer on click', async () => {
    const wrapper = shallowMount(Faq, {
      global: { plugins: [i18n], stubs: { 'i18n-t': true } }
    })
    expect(wrapper.text()).toContain(en.faq.q1)
    await wrapper.find('[data-testid="faq-q2"]').trigger('click')
    expect(wrapper.text()).toContain(en.faq.a2)
  })

  it('Faq says what the subscription pays for and points advanced users at dev mode', async () => {
    const wrapper = mount(Faq, { global: { plugins: [i18n] } })
    await wrapper.find('[data-testid="faq-q11"]').trigger('click')
    const answer = wrapper.get('[data-testid="faq-a11"]').text()
    expect(answer).toContain('Nothing on the device is deleted')
    expect(answer).not.toContain('{devmode}')
    expect(wrapper.get('[data-testid="faq-devmode"]').attributes('href'))
      .toBe('https://github.com/syncloud/platform/wiki/Dev-mode')
  })

  it('NotFound says so and offers a way back to the front page', () => {
    const wrapper = mount(NotFound, {
      global: { plugins: [i18n], stubs: { RouterLink: RouterLinkStub } }
    })
    expect(wrapper.get('[data-testid="notfound-heading"]').text()).toBe(en.notfound.heading)
    expect(wrapper.get('[data-testid="notfound-body"]').text()).toBe(en.notfound.body)
    expect(wrapper.find('[data-testid="notfound-home"]').exists()).toBe(true)
  })

  it('Privacy leads to the Mood app policy', () => {
    const wrapper = mount(Privacy, {
      global: { plugins: [i18n], stubs: { RouterLink: RouterLinkTarget } }
    })
    expect(wrapper.get('[data-testid="privacy-mood-link"]').attributes('href')).toBe('/mood/privacy')
  })

  it('MoodPrivacy dates the policy, names the publisher and links each service policy', () => {
    const wrapper = mount(MoodPrivacy, {
      global: { plugins: [i18n], stubs: { RouterLink: RouterLinkTarget } }
    })
    expect(wrapper.get('[data-testid="mood-privacy-heading"]').text()).toBe(en.privacy.mood_heading)
    expect(wrapper.get('[data-testid="mood-privacy-effective"]').text()).toBe('Effective date: 23 December 2026')
    expect(wrapper.get('[data-testid="mood-privacy-site-link"]').attributes('href')).toBe('/privacy')
    expect(wrapper.text()).toContain('SYNCLOUD LTD, 42 Quaggy Walk, London SE3 9EJ, United Kingdom')
    const links = wrapper.findAll('a').map(link => link.attributes('href'))
    expect(links).toEqual(expect.arrayContaining([
      'mailto:support@syncloud.it',
      'https://www.spotify.com/legal/privacy-policy/',
      'https://www.deezer.com/legal/personal-datas',
      'https://metabrainz.org/privacy',
      'https://policies.google.com/privacy',
      'https://ico.org.uk/make-a-complaint/'
    ]))
  })
})
