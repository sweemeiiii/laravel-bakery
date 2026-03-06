import React, { useState, useEffect } from 'react';
import { Link, Head, router, usePage } from '@inertiajs/react';

const ShippingPolicyModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                    <h3 className="text-lg font-bold text-gray-900">Shipping & Delivery Policy</h3>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <div className="p-6 text-sm text-gray-600 space-y-6">
                    <section>
                        <h4 className="text-base font-bold text-gray-900 mb-2">Shipping Information</h4>
                        <p>At Third Day Bakery, we are committed to ensuring your cookies arrive quickly and safely.</p>
                    </section>
                    
                    <section>
                        <h4 className="text-base font-bold text-gray-900 mb-2">Courier Rates</h4>
                        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                            <div>
                                <strong className="text-gray-800 block mb-1">West Malaysia</strong>
                                <ul className="list-disc ml-5 space-y-1">
                                    <li>Flat rate: RM 8.00</li>
                                    <li className="text-amber-700 font-medium">Free shipping for orders RM 90 and above.</li>
                                </ul>
                            </div>
                            <div>
                                <strong className="text-gray-800 block mb-1">East Malaysia (Sabah & Sarawak)</strong>
                                <ul className="list-disc ml-5 space-y-1">
                                    <li>0 - 1 kg: RM 15</li>
                                    <li>1.01 - 2 kg: RM 28</li>
                                    <li>2.01 - 3 kg: RM 47</li>
                                    <li>3.01 - 4 kg: RM 61</li>
                                    <li>4.01 - 5 kg: RM 75</li>
                                </ul>
                                <p className="mt-2 text-xs italic">For orders exceeding 5kg, please contact our support team for a custom quote.</p>
                            </div>
                        </div>
                    </section>
                    
                    <section>
                        <h4 className="text-base font-bold text-gray-900 mb-2">Delivery Policy</h4>
                        <ul className="list-decimal ml-5 space-y-2">
                            <li><strong>Packaging:</strong> We use high-quality bubble wrap to protect your items. However, minor cosmetic imperfections (cracks/crumbs) may occur during transit and are not considered defects.</li>
                            <li><strong>Customs & Duties:</strong> Recipients are responsible for any applicable local customs fees or taxes.</li>
                            <li><strong>Refunds & Replacements:</strong> Due to the perishable nature of our goods, all sales are final. If you receive a damaged package, please report it to us with photos within 24 hours of delivery.</li>
                            <li><strong>Accuracy:</strong> Please check your delivery details carefully. We are not responsible for failed deliveries due to incorrect addresses.</li>
                            <li><strong>Logistics:</strong> We use trusted third-party couriers. Once handed over, transit times and handling are managed by the courier service.</li>
                            <li><strong>Delays:</strong> Delivery dates are estimates. We generally cannot be held liable for delays caused by weather, traffic, or courier operations.</li>
                        </ul>
                    </section>
                    
                    <div className="pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
                        <p>Questions? Contact our support team +6013-3333333.</p>
                        <p className="mt-1">&copy; {new Date().getFullYear()} Third Day Bakery. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Checkout({ cart }) {
    const items = cart.items || [];
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    
    // Shipping Calculation Logic
    const [shippingCost, setShippingCost] = useState(null);
    const [shippingMessage, setShippingMessage] = useState('');
    const [isEastMalaysia, setIsEastMalaysia] = useState(false);
    const [showPolicy, setShowPolicy] = useState(false);
    
    // Constants
    const WEIGHT_PER_ITEM_KG = 0.6; // Estimated weight per item
    
    const [form, setForm] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        phone: '',
        payment_method: 'tng', // Default to TnG
        discount_code: '',
    });

    // Discount state
    const [discount, setDiscount] = useState(null);
    const [couponCode, setCouponCode] = useState('');
    const [couponError, setCouponError] = useState('');

    const applyCoupon = async () => {
        if (!couponCode) return;
        
        try {
            const response = await axios.post(route('checkout.apply-coupon'), { code: couponCode });
            setDiscount(response.data.discount_code);
            setForm(prev => ({ ...prev, discount_code: couponCode }));
            setCouponError('');
            alert('Discount code applied!');
        } catch (error) {
            setDiscount(null);
            setForm(prev => ({ ...prev, discount_code: '' }));
            setCouponError(error.response?.data?.message || 'Invalid discount code');
        }
    };
    
    // Handle payment submission
    const handleSubmit = () => {
        if (!shippingCost && shippingCost !== 0) {
            alert("Please enter a valid shipping address first.");
            return;
        }

        // Mock Payment Gateway Redirection
        // In a real app, you would send this to your API, which would then return a redirect URL to the payment provider.
        // Here we simulate the process.
        
        let gatewayName = form.payment_method === 'tng' ? "Touch 'n Go" : "FPX";
        let confirm = window.confirm(`Proceed to ${gatewayName} payment gateway for RM ${total.toFixed(2)}?`);
        
        if (confirm) {
            // Post data to backend to create order and initiate mock payment
            router.post('/checkout', { ...form, total });
        }
    };

    // Shipping Calculation Effect
    useEffect(() => {
        calculateShipping();
    }, [form.postalCode, subtotal, items]);

    const calculateShipping = () => {
        const { postalCode } = form;
        
        // Reset if no postal code
        if (!postalCode || postalCode.length < 5) { 
            setShippingCost(null);
            setShippingMessage('Enter a valid postal code to calculate shipping.');
            setIsEastMalaysia(false);
            return;
        }

        const code = parseInt(postalCode);
        if (isNaN(code)) {
            setShippingCost(null);
            setShippingMessage('Invalid postal code format.');
            return;
        }

        // East Malaysia Postcode Logic (Ranges: 87xxx-98xxx)
        // Generally Sabah: 88xxx-91xxx, Sarawak: 93xxx-98xxx, Labuan: 87xxx
        const isEast = (code >= 87000 && code <= 98859);
        setIsEastMalaysia(isEast);
        
        if (isEast) {
            // Calculate Total Weight
            const totalWeight = items.reduce((sum, item) => sum + (item.quantity * WEIGHT_PER_ITEM_KG), 0);
            
            let cost = 0;
            if (totalWeight <= 1) cost = 15;
            else if (totalWeight <= 2) cost = 28;
            else if (totalWeight <= 3) cost = 47;
            else if (totalWeight <= 4) cost = 61;
            else if (totalWeight <= 5) cost = 75;
            else {
                 // > 5kg: Contact support
                 setShippingCost(null); // Or restrict checkout
                 setShippingMessage('For orders over 5kg, please contact support for shipping rates.');
                 return;
            }
            setShippingCost(cost);
            setShippingMessage(`East Malaysia Shipping (${totalWeight.toFixed(1)}kg)`);
        } else {
            // West Malaysia
            if (subtotal >= 90) {
                setShippingCost(0);
                setShippingMessage('Free Shipping (Orders RM90+)');
            } else {
                setShippingCost(8);
                setShippingMessage('Standard Shipping (West Malaysia)');
            }
        }
    };

    let discountAmount = 0;
    if (discount) {
        if (discount.type === 'fixed') {
            discountAmount = parseFloat(discount.value);
        } else {
            discountAmount = subtotal * (parseFloat(discount.value) / 100);
        }
    }

    const total = (shippingCost !== null ? subtotal + shippingCost : subtotal) - discountAmount;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const { errors } = usePage().props;

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans text-gray-800">
            <Head title="Checkout" />
            <ShippingPolicyModal isOpen={showPolicy} onClose={() => setShowPolicy(false)} />
            
            {/* Left Column: Form Fields */}
            <div className="w-full md:w-3/5 lg:w-1/2 px-6 py-8 md:px-12 lg:px-20 order-2 md:order-1">
                <div className="max-w-xl mx-auto">
                    {/* Logo / Home Link */}
                    <Link href="/" className="mb-8 block">
                        <span className="text-3xl font-serif font-bold text-amber-900 tracking-tight">ThirdDayBakery</span>
                    </Link>

                    {/* Breadcrumbs */}
                    <nav className="flex text-sm text-gray-500 mb-8 space-x-2">
                        <Link href={route('cart.index')} className="text-amber-700 hover:text-amber-800 transition-colors">Cart</Link>
                        <span>&gt;</span>
                        <span className="text-gray-900 font-medium">Information</span>
                        <span>&gt;</span>
                        <span>Shipping</span>
                        <span>&gt;</span>
                        <span>Payment</span>
                    </nav>

                    {/* Contact Information */}
                    <div className="mb-10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Contact</h2>
                            <Link href={route('login')} className="text-amber-700 text-sm hover:underline">
                                Log in
                            </Link>
                        </div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                            value={form.email}
                            onChange={handleChange}
                        />
                        <div className="mt-3 flex items-center">
                            <input
                                id="newsletter"
                                type="checkbox"
                                className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                            />
                            <label htmlFor="newsletter" className="ml-2 block text-sm text-gray-600">
                                Email me with news and offers
                            </label>
                        </div>
                    </div>

                    {/* Delivery Address */}
                    <div className="mb-10">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Delivery</h2>
                        
                        <div className="space-y-4">
                            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3 bg-white">
                                <option>Malaysia</option>
                            </select>

                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="First name"
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                        value={form.firstName}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last name"
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                        value={form.lastName}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                value={form.address}
                                onChange={handleChange}
                            />

                            <input
                                type="text"
                                placeholder="Apartment, suite, etc. (optional)"
                                className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                            />

                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <input
                                        type="text"
                                        name="postalCode"
                                        placeholder="Postcode"
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                        value={form.postalCode}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City"
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                        value={form.city}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            
                            <div className="relative">
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone"
                                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                    value={form.phone}
                                    onChange={handleChange}
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center group cursor-help text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                                    </svg>
                                    
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-gray-800 text-white text-xs rounded shadow-lg invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 text-center">
                                        In case we need to contact you about your order.
                                        <div className="absolute bottom-0 right-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Discount Code */}
                            {/* <div className="mt-4">
                                <label htmlFor="discount_code" className="block text-sm font-medium text-gray-700">Discount Code</label>
                                <input
                                    type="text"
                                    name="discount_code"
                                    id="discount_code"
                                    placeholder="Enter discount code"
                                    className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                    value={form.discount_code}
                                    onChange={handleChange}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    If you have a discount code, please enter it here.
                                </p>
                                {errors && errors.discount_code && (
                                    <div className="text-red-500 text-xs mt-1">{errors.discount_code}</div>
                                )}
                            </div> */}
                            
                            <div className="flex items-center mt-4">
                                <input
                                    id="save-info"
                                    type="checkbox"
                                    className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                                />
                                <label htmlFor="save-info" className="ml-2 block text-sm text-gray-600">
                                    Save this information for next time
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Shipping Method Information Box */}
                     <div className="mb-10">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Shipping Method (Estimated)</h2>
                        <div className={`border rounded-lg p-4 text-sm transiton-colors ${shippingCost !== null ? 'bg-green-50 border-green-200 text-green-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                            {shippingCost !== null ? (
                                <div className="flex justify-between items-center">
                                    <span className="font-medium flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                                        </svg>
                                        {shippingMessage}
                                    </span>
                                    <span className="font-bold text-lg">
                                        {shippingCost === 0 ? 'Free' : `RM ${shippingCost.toFixed(2)}`}
                                    </span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                                    </svg>
                                    <span>{shippingMessage || 'Enter your postcode to view shipping rates.'}</span>
                                </div>
                            )}
                        </div>
                         {/* Notice for mixed users */}
                         {shippingMessage && shippingMessage.includes('5kg') && (
                            <div className="mt-2 text-xs text-red-600">
                                * Large orders to East Malaysia require manual shipping quotes.
                            </div>
                         )}
                    </div>

                    {/* Payment Options */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Payment</h2>
                        <p className="text-sm text-gray-500 mb-2">All transactions are secure and encrypted.</p>
                        
                        <div className="space-y-3">
                            {/* Touch 'n Go */}
                            <label className={`bg-white border rounded-lg p-4 flex items-center justify-between cursor-pointer transition-colors shadow-sm ${form.payment_method === 'tng' ? 'border-amber-500 ring-1 ring-amber-500' : 'border-gray-300 hover:border-amber-400'}`}>
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="radio" 
                                        name="payment_method" 
                                        value="tng"
                                        checked={form.payment_method === 'tng'}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                                    />
                                    <span className="font-medium text-gray-700">Touch 'n Go eWallet</span>
                                </div>
                                <div className="bg-blue-700 text-white text-[10px] px-2 py-1 rounded font-bold">
                                    TnG
                                </div>
                            </label>

                            {/* FPX */}
                            <label className={`bg-white border rounded-lg p-4 flex items-center justify-between cursor-pointer transition-colors shadow-sm ${form.payment_method === 'fpx' ? 'border-amber-500 ring-1 ring-amber-500' : 'border-gray-300 hover:border-amber-400'}`}>
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="radio" 
                                        name="payment_method" 
                                        value="fpx"
                                        checked={form.payment_method === 'fpx'}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                                    />
                                    <span className="font-medium text-gray-700">FPX Online Banking</span>
                                </div>
                                <div className="bg-orange-600 text-white text-[10px] px-2 py-1 rounded font-bold">
                                    FPX
                                </div>
                            </label>
                        </div>

                        <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded text-gray-500 text-xs flex items-start gap-2">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 text-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            <span>Your payment details are processed securely. You will be redirected to the secure payment gateway to complete your purchase.</span>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4 mt-8">
                        <Link href={route('cart.index')} className="text-amber-700 hover:text-amber-800 text-sm flex items-center justify-center sm:justify-start">
                            <span className="mr-2">&lt;</span> Return to cart
                        </Link>
                        <button 
                            onClick={handleSubmit}
                            className="bg-red-700 text-white px-8 py-4 rounded-lg font-bold hover:bg-red-800 transition-colors w-full sm:w-auto shadow-md"
                        >
                            Pay now
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column: Order Summary (Sidebar) */}
            <div className="w-full md:w-2/5 lg:w-1/2 bg-gray-50 border-l border-gray-200 order-1 md:order-2">
                <div className="max-w-md mx-auto px-6 py-8 md:px-8 lg:px-12 sticky top-0">
                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                        {items.length === 0 ? (
                            <p className="text-gray-500">Your cart is empty.</p>
                        ) : (
                            items.map((item) => (
                                <div key={item.id} className="flex gap-4 items-center">
                                    <div className="relative w-16 h-16 border border-gray-200 rounded-lg bg-white p-1">
                                        <div className="relative w-full h-full overflow-hidden rounded">
                                            <img
                                                src={item.product.image_url || '/images/pineappleball.jpeg'}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="absolute -top-2 -right-2 bg-gray-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                            {item.quantity}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-bold text-gray-800">{item.product.name}</h3>
                                        <p className="text-xs text-gray-500">{item.variant ? item.variant.name : 'Regular'}</p>
                                    </div>
                                    <div className="text-sm font-bold text-gray-900">
                                        RM {(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Discount Code */}
                    <div className="flex gap-2 mb-6 border-t border-b border-gray-200 py-6 flex-col">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Discount code"
                                className="flex-1 border-gray-300 rounded-md shadow-sm focus:border-amber-500 focus:ring-amber-500 p-3"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                            />
                            <button 
                                type="button" 
                                onClick={applyCoupon}
                                className="bg-gray-200 text-gray-500 px-4 py-2 rounded-md font-bold hover:bg-gray-300 transition-colors disabled:opacity-50"
                            >
                                Apply
                            </button>
                        </div>
                        {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
                        {discount && <p className="text-green-600 text-xs mt-1">Discount applied: {discount.code}</p>}
                    </div>

                    {/* Totals */}
                    <div className="space-y-2 mb-6 text-sm text-gray-600">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-bold text-gray-900">RM {subtotal.toFixed(2)}</span>
                        </div>
                        {discount && (
                            <div className="flex justify-between text-green-600">
                                <span>Discount</span>
                                <span className="font-bold">- RM {discountAmount.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <span 
                                className="flex items-center gap-1 relative cursor-pointer hover:text-amber-700 transition-colors select-none"
                                onClick={() => setShowPolicy(true)}
                                title="Click to view shipping policy"
                            >
                                Shipping
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                                </svg>
                            </span>
                            {shippingCost !== null ? (
                                <span className="font-bold text-gray-900">
                                    {shippingCost === 0 ? 'Free' : `RM ${shippingCost.toFixed(2)}`}
                                </span>
                            ) : (
                                <span className="text-gray-500 text-xs italic">{shippingMessage || 'Enter shipping address'}</span>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-lg font-bold text-gray-900 border-t border-gray-200 pt-6">
                        <span>Total</span>
                        <div className="flex items-end gap-2">
                            <span className="text-xs text-gray-500 font-normal mb-1">MYR</span>
                            <span>RM {total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
