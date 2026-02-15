import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center">
          <div className="text-6xl mb-6">✅</div>

          <h2 className="text-3xl font-bold text-black mb-4">
            Payment Successful!
          </h2>

          <p className="text-gray-700 mb-8">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>

          <div className="space-y-4">
            <Link to="/orders">
              <Button className="w-full" size="lg">
                View Orders
              </Button>
            </Link>

            <Link to="/products">
              <Button variant="secondary" className="w-full">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PaymentSuccess;