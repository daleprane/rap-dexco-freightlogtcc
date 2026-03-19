sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'freighttcclog',
            componentId: 'ZC_TTM_0006ObjectPage',
            contextPath: '/ZC_TTM_0006'
        },
        CustomPageDefinitions
    );
});