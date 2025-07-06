const getUrlBackend = () => (
    process.env.BACKEND || 'http://localhost:3000'
)

export default getUrlBackend