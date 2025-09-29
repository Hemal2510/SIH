const mongoose = reuire('mangoose')

const connectDB = async () => {
    try {
        
        await mongoose.connect('MongoDB Connected...')
        console.log('MongoDB Connected')

    } catch (err) {
        console.error(err.message)
    }
}

module.exports = connectDB