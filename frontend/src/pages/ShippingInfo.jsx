import React from 'react'

const ShippingInfo = () => {
    return (
        <div className="page-container section-spacing">
            <div className="card">
                <h1>Shipping Information</h1>

                <div className="mt-8">
                        <h3>Delivery Areas</h3>
                        <p>We deliver to major cities and towns. Fast shipping to get products to your pup quickly.</p>
                </div>

                <div className="mt-4">
                    <h3>Shipping Times</h3>
                    <ul>
                        <li><strong>Local Areas:</strong> 1-3 Business Days</li>
                        <li><strong>Regional Areas:</strong> 3-6 Business Days</li>
                        <li><strong>Remote Areas:</strong> 5-10 Business Days</li>
                    </ul>
                </div>

                <div className="mt-4">
                    <h3>Shipping Costs</h3>
                    <p>Shipping costs depend on location and order weight. Standard delivery fees are calculated at checkout.</p>
                </div>
            </div>
        </div>
    )
}

export default ShippingInfo
