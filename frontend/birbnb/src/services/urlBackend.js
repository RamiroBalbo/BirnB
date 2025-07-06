const getUrlBackend = () => (
    process.env.BACKEND || 'localhost:3000'
)

export default getUrlBackend