export const church = {
  name: 'RCCG Redeem Lion of Judah Parish',
  shortName: 'Redeem Lion of Judah',
  denomination: 'The Redeemed Christian Church of God',
  pastor: 'Pastor Olumuyiwa Oyenaiya',
  address: '2 Babatunde Street, Ali Shiba, Sanyo, Ota, Ogun State, Nigeria',
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`

export const liveStream = {
  youtubeChannelId: '',
  youtubeVideoId: '',
  facebookVideoUrl: '',
  youtubeChannelUrl: '',
  facebookPageUrl: '',
}

export const heroMedia = {
  poster: 'https://images.pexels.com/photos/34595035/pexels-photo-34595035.jpeg?cs=srgb&dl=pexels-caleboquendo-34595035.jpg&fm=jpg',
  sources: [
    { src: 'https://assets.mixkit.co/videos/24119/24119-720.mp4', type: 'video/mp4' },
    { src: 'https://assets.mixkit.co/videos/24119/24119-360.mp4', type: 'video/mp4' },
  ],
}

export const galleryItems = [
  // { id: 'g1', src: '/gallery/worship-1.jpg', alt: 'Worship during Sunday service', category: 'Worship', caption: 'Sunday worship' },
]

export const givingAccounts = [
  // { id: 'tithe', purpose: 'Tithes & offerings', bank: 'Bank name', accountName: 'Account name', accountNumber: '0000000000' },
]

export const testimonies = [
  // { id: 't1', name: 'First name', title: 'Short headline', message: 'The approved testimony text.', date: '1 December 2026' },
]
