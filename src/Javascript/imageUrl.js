const images = import.meta.glob('../Images/*', { eager: true, query: '?url', import: 'default' })
export const imageUrl = path => images['../' + path]
