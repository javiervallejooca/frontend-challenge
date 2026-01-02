import * as systemRepository from '../repositories/system.repository.js';

export const getSystemInfo = (req, res) => {
    const data = systemRepository.getSystemInfo();
    res.status(200).json(data);
};
