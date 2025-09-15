var APP_DATA = {
  "scenes": [
    {
      "id": "0-exterior",
      "name": "EXTERIOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.730784133018787,
        "pitch": 0.1850904987910873,
        "fov": 1.3274289077235746
      },
      "linkHotspots": [
        {
          "yaw": -0.20264347922485015,
          "pitch": 0.059316400660311075,
          "rotation": 0,
          "target": "1-interior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-interior",
      "name": "INTERIOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.7452087271799108,
        "pitch": 0,
        "fov": 1.3274289077235746
      },
      "linkHotspots": [
        {
          "yaw": 0.8658067269143324,
          "pitch": 0.16117409799773696,
          "rotation": 0,
          "target": "0-exterior"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "ONYX+EAST",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
