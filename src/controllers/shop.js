import Shop from '../database/models/shop.js';

export const getAllShops = async (req, res) => {
    try {
        const shops = await Shop.findAll();
        res.status(200).json(shops);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getShop = async (req, res) => {
    try {
        const shop = await Shop.findByPk(req.params.id);
        if (!shop) {
            return res.status(404).json({ message: 'Shop not found' });
        }
        res.status(200).json(shop);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createShop = async (req, res) => {
    try {
        const { name, description, location, phoneNumber, status } = req.body;
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });
        const shop = await Shop.create({ name, description, location, phoneNumber, userId, status });
        res.status(201).json(shop);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateShop = async (req, res) => {
    try {
        const shop = await Shop.findByPk(req.params.id);
        if (!shop) {
            return res.status(404).json({ message: 'Shop not found' });
        }
        await shop.update(req.body);
        res.status(200).json(shop);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteShop = async (req, res) => {
    try {
        const shop = await Shop.findByPk(req.params.id);
        if (!shop) {
            return res.status(404).json({ message: 'Shop not found' });
        }
        await shop.destroy();
        res.status(200).json({ message: 'Shop deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
