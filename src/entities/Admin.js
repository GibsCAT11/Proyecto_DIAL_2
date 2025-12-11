class Client {
    constructor(admin_id, name, phone, email, address, password, id_store) {
        this.admin_id = admin_id; 
        this.name = name;
        this.phone = phone || null;
        this.email = email || null;
        this.address = address || null;
        this.password = password || null;
        this.id_store = id_store;
    }
}

export default Client;
