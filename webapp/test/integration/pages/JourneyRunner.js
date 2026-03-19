sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"freighttcclog/test/integration/pages/ZC_TTM_0006List",
	"freighttcclog/test/integration/pages/ZC_TTM_0006ObjectPage"
], function (JourneyRunner, ZC_TTM_0006List, ZC_TTM_0006ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('freighttcclog') + '/index.html',
        pages: {
			onTheZC_TTM_0006List: ZC_TTM_0006List,
			onTheZC_TTM_0006ObjectPage: ZC_TTM_0006ObjectPage
        },
        async: true
    });

    return runner;
});

