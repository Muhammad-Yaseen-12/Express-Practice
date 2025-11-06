let middleware1 = (req, res, next) => {
    console.log('Middleware function executed');

    res.status(201).json({ message: 'Response from middleware1', data: req.body });

    // next();

}

export default middleware1;
