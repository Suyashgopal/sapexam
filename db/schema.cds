namespace exam.logistics;

type TransportMode : String enum {
    Air = 'A';
    Sea = 'S';
    Rail = 'R';
}

entity Shipments {
    key ID : String;
    customer : String;
    mode : TransportMode;
    virtual totalWeight : Decimal(10,2);
    virtual shippingFee : Decimal(10,2);
    packages : Composition of many Packages on packages.shipment = $self;
}

entity Packages {
    key ID : String;
    contents : String;
    weight : Decimal(10,2);
    shipment : Association to Shipments;
}
