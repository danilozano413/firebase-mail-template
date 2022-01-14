"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderMailTemplate = void 0;
const path = require("path");
const twig_1 = require("twig");
const config_service_1 = require("./config.service");
const renderMailTemplate = async (data, config) => {
    config = (0, config_service_1.getConfig)(config);
    const template = path.join(__dirname, '..', config.template.path, config.template.mail, 'index.html.twig');
    data = Object.assign(Object.assign({}, (data || {})), { title: (data === null || data === void 0 ? void 0 : data.title) || config.app.name, config: config });
    return await (0, twig_1.twig)({
        path: template,
        async: false
    }).render(data);
};
exports.renderMailTemplate = renderMailTemplate;
//# sourceMappingURL=template.service.js.map