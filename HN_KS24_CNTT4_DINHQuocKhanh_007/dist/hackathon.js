class Customer {
    constructor(name, email, phone) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.id = Customer.nextId++;
    }
    getDetails() {
        return `Customer #${this.id}: Name=${this.name}, Email=${this.email}, Phone=${this.phone}`;
    }
}
Customer.nextId = 1;
class Vehicle {
    constructor(type, rentalPricePerDay) {
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
        this.id = Vehicle.nextId++;
    }
    rent() { this.isAvailable = false; }
    returnVehicle() { this.isAvailable = true; }
}
Vehicle.nextId = 1;
class Car extends Vehicle {
    constructor(rentalPricePerDay) {
        super('Car', rentalPricePerDay);
    }
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ['Điều hòa', 'GPS dẫn đường']; }
    getInsurancePolicy() { return 'Bảo hiểm toàn diện, miễn thường $500'; }
}
class Motorcycle extends Vehicle {
    constructor(rentalPricePerDay) {
        super('Motorcycle', rentalPricePerDay);
    }
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ['Mũ bảo hiểm đi kèm']; }
    getInsurancePolicy() { return 'Bảo hiểm trách nhiệm dân sự cơ bản'; }
}
class Truck extends Vehicle {
    constructor(rentalPricePerDay) {
        super('Truck', rentalPricePerDay);
    }
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ['Thùng hàng lớn', 'Bửng nâng thủy lực']; }
    getInsurancePolicy() { return 'Bảo hiểm hàng hóa và phương tiện thương mại'; }
}
class Rental {
    constructor(customer, vehicle, days) {
        this.customer = customer;
        this.vehicle = vehicle;
        this.days = days;
        this.rentalId = Rental.nextRentalId++;
        this.totalCost = vehicle.calculateRentalCost(days);
    }
    getDetails() {
        return `Rental ${this.rentalId}: Customer ${this.customer.id} rented Vehicle ${this.vehicle.id} (${this.vehicle.type}) for ${this.days} days — Total Cost: ${this.totalCost}`;
    }
}
Rental.nextRentalId = 1;
class RentalAgency {
    constructor() {
        this.vehicles = [];
        this.customers = [];
        this.rentals = [];
    }
    addVehicle(vehicle) { this.vehicles.push(vehicle); }
    addCustomer(name, email, phone) {
        const cust = new Customer(name, email, phone);
        this.customers.push(cust);
        return cust;
    }
    rentVehicle(customerId, vehicleId, days) {
        const cust = this.customers.find(c => c.id === customerId);
        const veh = this.vehicles.find(v => v.id === vehicleId && v.isAvailable);
        if (!cust || !veh)
            return null;
        veh.rent();
        const rental = new Rental(cust, veh, days);
        this.rentals.push(rental);
        return rental;
    }
    returnVehicle(vehicleId) {
        const veh = this.vehicles.find(v => v.id === vehicleId);
        if (veh)
            veh.returnVehicle();
    }
    listAvailableVehicles() {
        return this.vehicles
            .filter(v => v.isAvailable)
            .map(v => `Vehicle #${v.id}: ${v.type}, Price/day=${v.rentalPricePerDay}`)
            .join("\n") || "Không còn xe trống";
    }
    listCustomerRentals(customerId) {
        return this.rentals
            .filter(r => r.customer.id === customerId)
            .map(r => r.getDetails())
            .join("\n") || "Khách hàng chưa thuê xe";
    }
    calculateTotalRevenue() {
        return this.rentals.reduce((sum, r) => sum + r.totalCost, 0);
    }
    getVehicleTypeCount() {
        const counts = this.vehicles.reduce((acc, v) => {
            acc[v.type] = (acc[v.type] || 0) + 1;
            return acc;
        }, {});
        return JSON.stringify(counts);
    }
    getVehicleFeatures(vehicleId) {
        const v = this.vehicles.find(v => v.id === vehicleId);
        return v ? `Features: ${v.getFeatures().join(', ')}` : "Không tìm thấy xe";
    }
    getVehicleInsurance(vehicleId) {
        const v = this.vehicles.find(v => v.id === vehicleId);
        return v ? `Insurance Policy: ${v.getInsurancePolicy()}` : "Không tìm thấy xe";
    }
}
const agency = new RentalAgency();
function mainLoop() {
    var _a;
    while (true) {
        const choice = prompt(`
=== MENU ===
1. Thêm khách hàng mới
2. Thêm phương tiện mới
3. Thuê xe
4. Trả xe
5. Hiển thị xe còn trống
6. Hiển thị hợp đồng khách hàng
7. Tổng doanh thu
8. Đếm xe theo loại
9. Xem tính năng & bảo hiểm xe
10. Thoát
Chọn:`);
        if (choice === null)
            break;
        switch (choice.trim()) {
            case "1":
                const name = prompt("Nhập tên:");
                const email = prompt("Nhập email:");
                const phone = prompt("Nhập số điện thoại:");
                if (name && email && phone) {
                    agency.addCustomer(name, email, phone);
                    alert("Đã thêm khách hàng");
                }
                break;
            case "2":
                const type = (_a = prompt("Loại xe (Car/Motorcycle/Truck):")) === null || _a === void 0 ? void 0 : _a.toLowerCase();
                const price = Number(prompt("Giá thuê/ngày:"));
                if (price > 0) {
                    if (type === "car")
                        agency.addVehicle(new Car(price));
                    else if (type === "motorcycle")
                        agency.addVehicle(new Motorcycle(price));
                    else if (type === "truck")
                        agency.addVehicle(new Truck(price));
                    else
                        alert("Loại xe không hợp lệ");
                }
                else
                    alert("Giá không hợp lệ");
                break;
            case "3":
                const cid = Number(prompt("ID khách hàng:"));
                const vid = Number(prompt("ID xe:"));
                const days = Number(prompt("Số ngày thuê:"));
                const rental = agency.rentVehicle(cid, vid, days);
                alert(rental ? "Thuê xe thành công" : "Thuê xe thất bại");
                break;
            case "4":
                const retVid = Number(prompt("ID xe cần trả:"));
                agency.returnVehicle(retVid);
                alert("Đã trả xe");
                break;
            case "5":
                alert(agency.listAvailableVehicles());
                break;
            case "6":
                const custId = Number(prompt("ID khách hàng:"));
                alert(agency.listCustomerRentals(custId));
                break;
            case "7":
                alert(`Tổng doanh thu: ${agency.calculateTotalRevenue()}`);
                break;
            case "8":
                alert(agency.getVehicleTypeCount());
                break;
            case "9":
                break;
            case "10":
                alert("Tạm biệt!");
                return;
            default:
                alert("Lựa chọn không hợp lệ");
        }
    }
}
mainLoop();
