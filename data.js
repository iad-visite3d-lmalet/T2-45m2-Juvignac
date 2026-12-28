var APP_DATA = {
  "scenes": [
    {
      "id": "0-palier",
      "name": "Palier",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.5707963267948966,
        "pitch": 0.39269908169872414,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.5707963267948966,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "1-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-cuisine",
      "name": "Cuisine",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.31415926535897926,
        "pitch": 0.19634954084936207,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.7853981633974483,
          "pitch": 0.5694136684631501,
          "rotation": 0,
          "target": "2-sejour"
        },
        {
          "yaw": 2.297289627937536,
          "pitch": 0.746128255227576,
          "rotation": 0,
          "target": "0-palier"
        },
        {
          "yaw": 1.1309733552923258,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "5-salle-de-bain"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-sejour",
      "name": "Séjour",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.31415926535897926,
        "pitch": 0.23561944901923434,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -0.09817477042468103,
          "pitch": 0.6086835766330223,
          "rotation": 0,
          "target": "3-terrasse"
        },
        {
          "yaw": 2.8667032964006864,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "1-cuisine"
        },
        {
          "yaw": 2.0498892064673404,
          "pitch": 0.5969026041820605,
          "rotation": 0,
          "target": "4-chambre"
        },
        {
          "yaw": 2.297289627937536,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "5-salle-de-bain"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-terrasse",
      "name": "Terrasse",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.4137166941154067,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.590431280879833,
          "pitch": 0.8835729338221293,
          "rotation": 0,
          "target": "2-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-chambre",
      "name": "Chambre",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.5890486225480862,
        "pitch": 0.27488935718910695,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.9242255003237485,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "2-sejour"
        },
        {
          "yaw": 2.1794799034279193,
          "pitch": 0.7657632093125122,
          "rotation": 0,
          "target": "5-salle-de-bain"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-salle-de-bain",
      "name": "Salle de bain",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7853981633974483,
        "pitch": 0.23561944901923434,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.9242255003237485,
          "pitch": 0.746128255227576,
          "rotation": 0,
          "target": "2-sejour"
        },
        {
          "yaw": 2.3365595361074085,
          "pitch": 0.7264933011426395,
          "rotation": 0,
          "target": "4-chambre"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "T2 45m² Juvignac",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
