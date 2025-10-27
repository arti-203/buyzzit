import tf from '@tensorflow/tfjs-node';
import Product from '../models/Product.js';

class PricePredictor {
  constructor() {
    this.model = tf.sequential();
    this.model.add(tf.layers.dense({ units: 1, inputShape: [3] }));
    this.model.compile({ loss: 'meanSquaredError', optimizer: 'adam' });
  }

  async trainModel() {
    const products = await Product.find().populate('priceHistory');
    const trainingData = products.map(p => ({
      xs: [p.views, p.negotiations.length, p.priceHistory.length],
      ys: [p.price]
    }));
    
    const xs = tf.tensor2d(trainingData.map(d => d.xs));
    const ys = tf.tensor2d(trainingData.map(d => d.ys));
    
    await this.model.fit(xs, ys, { epochs: 100 });
  }

  async predictPrice(productId) {
    const product = await Product.findById(productId).populate('priceHistory');
    const input = tf.tensor2d([[
      product.views,
      product.negotiations.length,
      product.priceHistory.length
    ]]);
    return this.model.predict(input).dataSync()[0];
  }
}

export default new PricePredictor();