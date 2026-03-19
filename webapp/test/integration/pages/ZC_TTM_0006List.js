sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'freighttcclog',
            componentId: 'ZC_TTM_0006List',
            contextPath: '/ZC_TTM_0006'
        },
        CustomPageDefinitions
    );
});