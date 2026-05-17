module.exports = async function() {
    const { Shipments, Packages } = this.entities;

    this.after('READ', Shipments, async (shipments, req) => {
        const shipmentsArray = Array.isArray(shipments) ? shipments : [shipments];
        
        for (const shipment of shipmentsArray) {
            if (!shipment) continue;

            // Get packages for this shipment
            const packages = await SELECT.from(Packages).where({ shipment_ID: shipment.ID });
            
            // Calculate totalWeight
            shipment.totalWeight = packages.reduce((sum, pkg) => sum + (pkg.weight || 0), 0);
            
            // Calculate shippingFee based on mode
            const rates = { A: 15, S: 5, R: 8 };
            const rate = rates[shipment.mode] || 0;
            shipment.shippingFee = shipment.totalWeight * rate;
        }
    });
};
