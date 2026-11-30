<!-- webwriter:metadata:start -->
# Uml Diagram (`@webwriter/uml-diagram@2.1.2`)
[License: MIT](LICENSE) · Version 2.1.2 · `npm install @webwriter/uml-diagram`

Create and practice UML class, object, and sequence diagrams.
<!-- webwriter:metadata:end -->

<!-- webwriter:manual:start -->
## Authoring

Store each relation in the `outputs` of its source class, pointing at the class where the widget draws the head: a subclass points at its superclass, a class at the interface it realizes, a part at its whole. Leave out self-relations: they need a hidden proxy node, which only the widget writes. With `validationMode` `"all"` or `"custom"`, write starting diagrams that pass the checks themselves, such as class names in upper case and member names in lower case.

## Conversions

The shown diagram exports as PlantUML (`.puml`, or a `pre`) and as SVG (`image/svg+xml`, or an `img`); the JSON export (`.json`) is the data block, with all settings and diagrams. SVG is a picture of the shown diagram. PlantUML keeps names, members, relation types, multiplicities and relation names, or lifelines, messages, activations and fragments; it leaves out settings, positions, relation roles and the other two diagrams. A PlantUML file or `pre` replaces the class diagram (classes), the object diagram (`object`) or the sequence diagram (participants), laid out anew, and shows its tab; lines outside this subset are skipped. A JSON file replaces the settings and diagrams it holds.

## Display

Diagram text and lines follow `--ww-text-color` and `--ww-font-family`, the selection and the active tab `--ww-theme-accent-1`. Every class, relation, lifeline and message can be focused: arrow keys move it, Enter opens its drawer, Delete removes it, and a long press opens its menu. The layout fits widths from 300 to 2100 px. In print, the toolbars are left out and the shown diagram is fitted to the page.
<!-- webwriter:manual:end -->

<!-- webwriter:reference:start -->
## Usage
Each widget is a custom element with a script and a stylesheet. From a CDN:

```html
<link href="https://cdn.jsdelivr.net/npm/@webwriter/uml-diagram/dist/widgets/webwriter-uml-diagram.css" rel="stylesheet">
<script type="module" src="https://cdn.jsdelivr.net/npm/@webwriter/uml-diagram/dist/widgets/webwriter-uml-diagram.js"></script>
<webwriter-uml-diagram></webwriter-uml-diagram>
```

With a bundler, run `npm install @webwriter/uml-diagram` and import `@webwriter/uml-diagram/widgets/webwriter-uml-diagram.js`.

## `WebwriterUmlDiagram` (`<webwriter-uml-diagram>`)

Modelling workspace in which learners draw UML class, object and sequence diagrams, one tab each.
Use it for modelling exercises: give a partial starting diagram, hide the tools that are not needed and disable
unused tabs; learners can reset to the authored diagrams. It has no answer key: the checks only cover UML rules
and naming. All content is one child `<script type="application/json" slot="data">`; without it, all three tabs
start empty (the sequence diagram with one lifeline).

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `diagramType` (`diagram-type`) | `"class-diagram" \| "object-diagram" \| "sequence-diagram"` | The diagram tab that is shown. A type that `globalSettings` disables is still shown, with its tab; other values show an empty frame. | `"class-diagram"` |

**Data block:** Settings and the starting class, object and sequence diagrams.

<details>
<summary>JSON Schema</summary>

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://cdn.jsdelivr.net/npm/@webwriter/uml-diagram@2/schemas/uml-diagram.schema.json",
  "title": "UML diagram data block",
  "description": "Settings and the starting diagrams of the three tabs, which learners can reset to. Every key is optional and keeps its default; settings are merged over their defaults. Positions and lengths are canvas pixels.",
  "type": "object",
  "properties": {
    "globalSettings": {
      "type": "object",
      "description": "Settings of the whole widget.",
      "properties": {
        "classDiagramEnabled": {
          "type": "boolean",
          "default": true,
          "description": "Class diagram tab; false hides it."
        },
        "objectDiagramEnabled": {
          "type": "boolean",
          "default": true,
          "description": "Object diagram tab; false hides it."
        },
        "sequenceDiagramEnabled": {
          "type": "boolean",
          "default": true,
          "description": "Sequence diagram tab; false hides it."
        },
        "useCheckpoint": {
          "type": "boolean",
          "default": true,
          "description": "A learner's reset returns to the authored diagram, not to an empty one."
        },
        "validationMode": {
          "enum": [
            "off",
            "all",
            "custom"
          ],
          "default": "off",
          "description": "Which check… rules apply. off: none; all: every one, whatever its flag; custom: those set true in the diagram's settings. Broken rules are marked; forbidden relations are refused."
        }
      }
    },
    "classSettings": {
      "$ref": "#/$defs/classSettings",
      "description": "Tools, limits and checks of the class diagram."
    },
    "objectSettings": {
      "$ref": "#/$defs/classSettings",
      "description": "The same for the object diagram, with other defaults: of the element and relation tools only objectExists and the three associations are true; protectedExists, packageExists, showVisibilityInObjects, checkEmptyClassNames, checkConstructorReturnType, checkDependencyStereotypeSyntax and checkRelationMultiplicitySyntax are false."
    },
    "sequenceSettings": {
      "type": "object",
      "description": "Tools, limits and checks of the sequence diagram. A …Exists flag offers a tool; false hides it, authored elements stay. Booleans default to true unless a default is given.",
      "properties": {
        "synchronousMessageExists": {
          "type": "boolean",
          "description": "sync messages."
        },
        "asynchronousMessageExists": {
          "type": "boolean",
          "description": "async messages."
        },
        "replyMessageExists": {
          "type": "boolean",
          "description": "reply messages."
        },
        "createMessageExists": {
          "type": "boolean",
          "description": "create messages."
        },
        "destroyMessageExists": {
          "type": "boolean",
          "description": "destroy messages."
        },
        "foundMessageExists": {
          "type": "boolean",
          "description": "found messages."
        },
        "lostMessageExists": {
          "type": "boolean",
          "description": "lost messages."
        },
        "optionalFragmentExists": {
          "type": "boolean",
          "description": "opt fragments."
        },
        "alternativeFragmentExists": {
          "type": "boolean",
          "description": "alt fragments."
        },
        "loopFragmentExists": {
          "type": "boolean",
          "description": "loop fragments."
        },
        "activationExists": {
          "type": "boolean",
          "description": "Activations."
        },
        "iconsInObjectBoxExists": {
          "type": "boolean",
          "description": "The lifeline icon picker; authored icons still show."
        },
        "maxNumberOfLifelines": {
          "type": "integer",
          "default": 10,
          "description": "Most lifelines. Learners can always add lifelines up to it; set it to the authored number to allow no new ones."
        },
        "maxNumberOfMessages": {
          "type": "integer",
          "default": 50,
          "description": "Most messages."
        },
        "maxNumberOfFragments": {
          "type": "integer",
          "default": 10,
          "description": "Most fragments."
        },
        "maxNumberOfActivations": {
          "type": "integer",
          "default": 20,
          "description": "Most activations."
        },
        "checkForEmptyObjectNames": {
          "type": "boolean",
          "description": "Lifelines need a name."
        },
        "checkForEmptyClassNames": {
          "type": "boolean",
          "default": false,
          "description": "Lifelines need a className."
        },
        "checkForFirstLetterOfObject": {
          "type": "boolean",
          "description": "Lifeline names lowercase first, no spaces."
        },
        "checkForFirstLetterOfClass": {
          "type": "boolean",
          "description": "Class names uppercase first, no spaces."
        },
        "checkForFirstLetterOfMessages": {
          "type": "boolean",
          "description": "Message names lowercase first, except replies and names starting with <; assignments without spaces."
        },
        "checkForEmptyGuards": {
          "type": "boolean",
          "description": "Guards not empty."
        },
        "checkForFragmentOverlap": {
          "type": "boolean",
          "description": "Marks overlapping fragments; needs true even in all mode."
        }
      }
    },
    "classDiagramData": {
      "description": "The class diagram. Default: empty.",
      "anyOf": [
        {
          "$ref": "#/$defs/diagram"
        },
        {
          "type": "string",
          "description": "It as JSON text."
        }
      ]
    },
    "objectDiagramData": {
      "description": "The object diagram: nodes of type object, links of type association-undirected. Default: empty.",
      "anyOf": [
        {
          "$ref": "#/$defs/diagram"
        },
        {
          "type": "string",
          "description": "It as JSON text."
        }
      ]
    },
    "sequenceModelData": {
      "type": "object",
      "description": "The sequence diagram. Default: one lifeline. All y are absolute.",
      "required": [
        "lifelines",
        "messages"
      ],
      "properties": {
        "lifelines": {
          "type": "array",
          "description": "Left to right, 250 px apart: an 80 px head box above a dashed line.",
          "items": {
            "type": "object",
            "required": [
              "id",
              "name",
              "y",
              "length"
            ],
            "properties": {
              "id": {
                "type": "string",
                "description": "Unique id."
              },
              "name": {
                "type": "string",
                "description": "Object name, shown as name : className."
              },
              "className": {
                "type": "string",
                "description": "Its class."
              },
              "stereotype": {
                "type": "string",
                "description": "Shown above the name."
              },
              "icon": {
                "enum": [
                  "",
                  "none",
                  "user",
                  "users",
                  "device-desktop",
                  "device-mobile",
                  "world",
                  "server",
                  "cloud",
                  "database",
                  "api",
                  "settings",
                  "lock",
                  "mail",
                  "file",
                  "clock",
                  "credit-card"
                ],
                "description": "Icon in the head; user marks an actor."
              },
              "y": {
                "type": "number",
                "description": "Top of the head: 40, or the y of the create message creating it."
              },
              "length": {
                "type": "number",
                "minimum": 120,
                "description": "The line ends at y + length or at a destroy message."
              },
              "activations": {
                "type": "array",
                "description": "Activation bars; one starting inside another is nested.",
                "items": {
                  "type": "object",
                  "required": [
                    "id",
                    "y",
                    "length"
                  ],
                  "properties": {
                    "id": {
                      "type": "string",
                      "description": "Unique id."
                    },
                    "y": {
                      "type": "number",
                      "description": "Top, at the message starting it."
                    },
                    "length": {
                      "type": "number",
                      "minimum": 15,
                      "description": "Height."
                    }
                  }
                }
              }
            }
          }
        },
        "messages": {
          "type": "array",
          "description": "Between y + 100 and y + length - 20 of their lifelines; best 40 to 60 px apart.",
          "items": {
            "type": "object",
            "required": [
              "id",
              "type",
              "sourceId",
              "targetId",
              "y",
              "name"
            ],
            "properties": {
              "id": {
                "type": "string",
                "description": "Unique id."
              },
              "type": {
                "enum": [
                  "sync",
                  "async",
                  "reply",
                  "create",
                  "destroy",
                  "found",
                  "lost"
                ],
                "description": "sync: filled head; async: open head; reply and create: dashed; create points at the head of the lifeline it creates; destroy ends the target lifeline; found comes from outside, lost goes outside."
              },
              "sourceId": {
                "type": "string",
                "description": "Sender lifeline id; \"external\" for found."
              },
              "targetId": {
                "type": "string",
                "description": "Receiver lifeline id, the sender's for a self-message; \"external\" for lost."
              },
              "y": {
                "type": "number",
                "description": "Height of the arrow; for create the created lifeline's y, the arrow is 40 px lower."
              },
              "name": {
                "type": "string",
                "description": "Call or reply, such as \"pay(total)\"."
              },
              "assignment": {
                "type": "string",
                "description": "Result variable, shown as assignment = name."
              }
            }
          }
        },
        "fragments": {
          "type": "array",
          "description": "Combined fragments around messages.",
          "items": {
            "type": "object",
            "required": [
              "id",
              "type",
              "startLifelineId",
              "endLifelineId",
              "y",
              "operands"
            ],
            "properties": {
              "id": {
                "type": "string",
                "description": "Unique id."
              },
              "type": {
                "enum": [
                  "opt",
                  "alt",
                  "loop"
                ],
                "description": "Optional, alternatives or loop."
              },
              "startLifelineId": {
                "type": "string",
                "description": "Leftmost lifeline spanned."
              },
              "endLifelineId": {
                "type": "string",
                "description": "Rightmost lifeline spanned."
              },
              "y": {
                "type": "number",
                "description": "Top, about 35 px above its first message."
              },
              "operands": {
                "type": "array",
                "minItems": 1,
                "description": "Regions stacked down from y; alt has one per branch.",
                "items": {
                  "type": "object",
                  "required": [
                    "id",
                    "guard",
                    "height"
                  ],
                  "properties": {
                    "id": {
                      "type": "string",
                      "description": "Unique id."
                    },
                    "guard": {
                      "type": "string",
                      "description": "Condition such as \"[valid]\"; the last of an alt \"[else]\"."
                    },
                    "height": {
                      "type": "number",
                      "minimum": 30,
                      "description": "Height, around its messages."
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  "$defs": {
    "classSettings": {
      "type": "object",
      "description": "A …Exists flag offers a tool; false hides it, authored elements stay. Booleans default to true unless a default is given.",
      "properties": {
        "standardExists": {
          "type": "boolean",
          "description": "Standard classes."
        },
        "abstractExists": {
          "type": "boolean",
          "description": "Abstract classes."
        },
        "interfaceExists": {
          "type": "boolean",
          "description": "Interfaces."
        },
        "enumExists": {
          "type": "boolean",
          "description": "Enums."
        },
        "objectExists": {
          "type": "boolean",
          "default": false,
          "description": "Objects."
        },
        "parameterizedExists": {
          "type": "boolean",
          "description": "Parameterized classes."
        },
        "recordExists": {
          "type": "boolean",
          "description": "Records."
        },
        "dataTypeExists": {
          "type": "boolean",
          "description": "Data types."
        },
        "annotationExists": {
          "type": "boolean",
          "description": "Annotations."
        },
        "associationClassExists": {
          "type": "boolean",
          "description": "The Save & Add Association Class button of associations."
        },
        "associationExists": {
          "type": "boolean",
          "description": "Directed associations."
        },
        "associationBidirectionalExists": {
          "type": "boolean",
          "description": "Bidirectional associations."
        },
        "associationUndirectedExists": {
          "type": "boolean",
          "description": "Undirected associations."
        },
        "inheritanceExists": {
          "type": "boolean",
          "description": "Inheritance."
        },
        "realizationExists": {
          "type": "boolean",
          "description": "Realization."
        },
        "compositionExists": {
          "type": "boolean",
          "description": "Composition."
        },
        "aggregationExists": {
          "type": "boolean",
          "description": "Aggregation."
        },
        "dependencyExists": {
          "type": "boolean",
          "description": "Dependency."
        },
        "protectedExists": {
          "type": "boolean",
          "description": "Protected visibility (public, private always)."
        },
        "packageExists": {
          "type": "boolean",
          "description": "Package visibility."
        },
        "showMethodsInObjects": {
          "type": "boolean",
          "default": false,
          "description": "Methods in objects."
        },
        "showParametersInObjects": {
          "type": "boolean",
          "default": false,
          "description": "Parameters in object drawers."
        },
        "showModifiersInObjects": {
          "type": "boolean",
          "default": false,
          "description": "Static, final in object drawers."
        },
        "showVisibilityInObjects": {
          "type": "boolean",
          "description": "Visibility in objects."
        },
        "maxClasses": {
          "type": "integer",
          "default": 20,
          "description": "Most classes or objects."
        },
        "maxRelations": {
          "type": "integer",
          "default": 20,
          "description": "Most relations."
        },
        "maxNumberRelationsBetweenTwoClasses": {
          "type": "integer",
          "default": 3,
          "description": "Most relations per pair."
        },
        "checkEmptyClassNames": {
          "type": "boolean",
          "description": "Classes need a name."
        },
        "checkEmptyObjectNames": {
          "type": "boolean",
          "description": "Objects need an objectName."
        },
        "checkEmptyAttrMethParamFields": {
          "type": "boolean",
          "description": "Members, parameters need name and type."
        },
        "checkConstructorReturnType": {
          "type": "boolean",
          "description": "Constructors without return type."
        },
        "checkUniqueNames": {
          "type": "boolean",
          "description": "Class names unique in the diagram, attribute names in their class, parameter names in their method."
        },
        "checkNamingConventions": {
          "type": "boolean",
          "description": "Classes start uppercase, objects and members lowercase; no spaces."
        },
        "checkModifiers": {
          "type": "boolean",
          "description": "Modifiers fit the type, e.g. public interface members."
        },
        "checkClassConnections": {
          "type": "boolean",
          "description": "Type changes fit the relations."
        },
        "checkNoConstructorsInObjects": {
          "type": "boolean",
          "description": "No constructors in objects."
        },
        "checkDependencyStereotypeSyntax": {
          "type": "boolean",
          "description": "Dependency names in << >> or « »."
        },
        "checkRelationMultiplicitySyntax": {
          "type": "boolean",
          "description": "Multiplicities like 1, 0..1, *, 1..*."
        },
        "checkRelationalLogic": {
          "type": "boolean",
          "description": "Refuses relations UML forbids, e.g. inheritance cycles."
        }
      }
    },
    "diagram": {
      "type": "object",
      "description": "{\"drawflow\":{\"Home\":{\"data\":{\"1\":node,…}}}}",
      "required": [
        "drawflow"
      ],
      "properties": {
        "drawflow": {
          "type": "object",
          "description": "Holds Home.",
          "required": [
            "Home"
          ],
          "properties": {
            "Home": {
              "type": "object",
              "description": "Holds data.",
              "required": [
                "data"
              ],
              "properties": {
                "data": {
                  "type": "object",
                  "description": "Nodes by id.",
                  "additionalProperties": {
                    "$ref": "#/$defs/node"
                  }
                }
              }
            }
          }
        }
      }
    },
    "node": {
      "type": "object",
      "description": "A class or object. The widget also writes name, class, html and typenode, which it does not read.",
      "required": [
        "id",
        "pos_x",
        "pos_y",
        "data"
      ],
      "properties": {
        "id": {
          "type": "integer",
          "description": "Equal to its key."
        },
        "pos_x": {
          "type": "number",
          "description": "Left edge; columns about 380 px apart."
        },
        "pos_y": {
          "type": "number",
          "description": "Top edge; rows about 330 px apart."
        },
        "data": {
          "anyOf": [
            {
              "$ref": "#/$defs/classData"
            },
            {
              "$ref": "#/$defs/proxyData"
            }
          ],
          "description": "The class or object."
        },
        "outputs": {
          "type": "object",
          "description": "Relations stored on their source class, one port each: output_1, output_2, …. The source is the subclass for inheritance, the implementing class for realization and the part for composition and aggregation, never the superclass, interface or whole.",
          "additionalProperties": {
            "type": "object",
            "description": "A port.",
            "required": [
              "connections"
            ],
            "properties": {
              "connections": {
                "type": "array",
                "description": "Its relation.",
                "items": {
                  "type": "object",
                  "required": [
                    "node",
                    "output"
                  ],
                  "properties": {
                    "node": {
                      "type": [
                        "string",
                        "integer"
                      ],
                      "description": "Target id: the superclass, interface or whole of those relation types."
                    },
                    "output": {
                      "type": "string",
                      "description": "Port on the target: input_1, input_2, … per relation into it."
                    },
                    "data": {
                      "type": "object",
                      "description": "Type and labels; empty labels can be left out.",
                      "properties": {
                        "connectionType": {
                          "enum": [
                            "association",
                            "association-bidirectional",
                            "association-undirected",
                            "inheritance",
                            "realization",
                            "composition",
                            "aggregation",
                            "dependency"
                          ],
                          "description": "Heads sit at the target (bidirectional: both ends; undirected or missing: none): the superclass or interface for inheritance and realization, the whole for composition and aggregation. realization and dependency are dashed."
                        },
                        "relationName": {
                          "type": "string",
                          "description": "Middle label; a dependency's stereotype, e.g. «use»."
                        },
                        "sourceMultiplicity": {
                          "type": "string",
                          "description": "At the source end, e.g. 1 or 0..*."
                        },
                        "targetMultiplicity": {
                          "type": "string",
                          "description": "At the target end."
                        },
                        "sourceRole": {
                          "type": "string",
                          "description": "Role at the source end."
                        },
                        "targetRole": {
                          "type": "string",
                          "description": "Role at the target end."
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        "inputs": {
          "type": "object",
          "description": "Mirror of the relations ending here; not read, can be left out."
        }
      }
    },
    "classData": {
      "type": "object",
      "required": [
        "type",
        "name",
        "attributes",
        "methods",
        "enumValues"
      ],
      "properties": {
        "type": {
          "enum": [
            "standard",
            "abstract",
            "interface",
            "enum",
            "object",
            "param-class",
            "datatype",
            "record",
            "annotation"
          ],
          "description": "Kind; param-class takes template parameters."
        },
        "name": {
          "type": "string",
          "description": "Class name; an object's class or \"\"."
        },
        "objectName": {
          "type": "string",
          "description": "Object name, shown as objectName : name."
        },
        "attributes": {
          "type": "array",
          "description": "Attributes.",
          "items": {
            "type": "object",
            "required": [
              "name",
              "type"
            ],
            "properties": {
              "visibility": {
                "enum": [
                  "public",
                  "private",
                  "protected",
                  "package"
                ],
                "description": "+ - # ~; objects hide it by default."
              },
              "name": {
                "type": "string",
                "description": "Name."
              },
              "type": {
                "type": "string",
                "description": "Type; in an object the value, such as \"\\\"Lena\\\"\" or \"17\"."
              },
              "isStatic": {
                "type": "boolean",
                "description": "Static, underlined."
              },
              "isFinal": {
                "type": "boolean",
                "description": "Shows {readOnly}."
              },
              "isParam": {
                "type": "boolean",
                "description": "Template parameter of a param-class."
              }
            }
          }
        },
        "methods": {
          "type": "array",
          "description": "Methods; [] in objects.",
          "items": {
            "type": "object",
            "required": [
              "name",
              "returnType",
              "parameters"
            ],
            "properties": {
              "visibility": {
                "enum": [
                  "public",
                  "private",
                  "protected",
                  "package"
                ],
                "description": "+ - # ~."
              },
              "name": {
                "type": "string",
                "description": "Name; a constructor's is the class name."
              },
              "returnType": {
                "type": "string",
                "description": "\"\" for a constructor."
              },
              "parameters": {
                "type": "array",
                "description": "Parameters.",
                "items": {
                  "type": "object",
                  "required": [
                    "name",
                    "type"
                  ],
                  "properties": {
                    "name": {
                      "type": "string",
                      "description": "Name."
                    },
                    "type": {
                      "type": "string",
                      "description": "Type."
                    }
                  }
                }
              },
              "isStatic": {
                "type": "boolean",
                "description": "Static, underlined."
              },
              "isFinal": {
                "type": "boolean",
                "description": "Shows {final}."
              }
            }
          }
        },
        "enumValues": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Literals of an enum; [] for other kinds."
        },
        "associatedConnectionId": {
          "type": "string",
          "description": "Makes it the association class of relation node_in_node-<target>_node_out_node-<source>_<output_N>_<input_M>."
        }
      }
    },
    "proxyData": {
      "type": "object",
      "description": "Invisible target of a self-relation, written by the widget.",
      "required": [
        "isProxy",
        "parentNodeId"
      ],
      "properties": {
        "isProxy": {
          "const": true,
          "description": "Marks a proxy."
        },
        "parentNodeId": {
          "type": "string",
          "description": "Id of the looping class."
        }
      }
    }
  }
}
```

</details>

**Properties:**
- `classSettings`: Class diagram settings: the `classSettings` key of the data block.
- `objectSettings`: Object diagram settings: the `objectSettings` key of the data block.
- `sequenceSettings`: Sequence diagram settings: the `sequenceSettings` key of the data block.
- `globalSettings`: Settings of the whole widget: the `globalSettings` key of the data block.
- `sequenceModelData`: The sequence diagram: the `sequenceModelData` key of the data block.
- `classDiagramData`: The class diagram as JSON text; the `classDiagramData` key of the data block holds it as an object.
- `objectDiagramData`: The object diagram as JSON text; the `objectDiagramData` key of the data block holds it as an object.

**Slots:**
- `data`: The data block.

**CSS parts:**
- `tabs`: The row of diagram tabs above the frame.
- `frame`: The bordered frame around the toolbar and the canvas.

**Methods:**
- `openSettings()`: Opens the dialog with all settings, as the "Configure diagrams" action does

**Editing config:** `label: UML Diagram` · `importFormats: .puml, .json` · `exportFormats: .puml, image/svg+xml, .json`

## Examples
Markup from the package's snippets: the most complete example of each widget variant, and one from each snippet. `…` marks a data URL shortened to its media type. Copy the structure and attribute encoding, then replace the content.

<details>
<summary>Library Loan: <code>&lt;webwriter-uml-diagram&gt;</code></summary>

```html
<webwriter-uml-diagram diagram-type="class-diagram"><script type="application/json" slot="data">{"classDiagramData":{"drawflow":{"Home":{"data":{"1":{"id":1,"pos_x":40,"pos_y":40,"data":{"type":"standard","name":"Library","attributes":[{"visibility":"private","name":"name","type":"String"}],"methods":[{"visibility":"public","name":"findBooks","returnType":"Book[]","parameters":[{"name":"title","type":"String"}]}],"enumValues":[]}},"2":{"id":2,"pos_x":420,"pos_y":40,"data":{"type":"standard","name":"Book","attributes":[{"visibility":"private","name":"isbn","type":"String"},{"visibility":"private","name":"title","type":"String"},{"visibility":"private","name":"author","type":"String"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"1","output":"input_1","data":{"connectionType":"aggregation","sourceMultiplicity":"0..*","targetMultiplicity":"1"}}]}}},"3":{"id":3,"pos_x":800,"pos_y":40,"data":{"type":"standard","name":"BookCopy","attributes":[{"visibility":"private","name":"inventoryNo","type":"int"},{"visibility":"private","name":"status","type":"CopyStatus"}],"methods":[{"visibility":"public","name":"isAvailable","returnType":"boolean","parameters":[]},{"visibility":"public","name":"setStatus","returnType":"void","parameters":[{"name":"status","type":"CopyStatus"}]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_1","data":{"connectionType":"composition","sourceMultiplicity":"1..*","targetMultiplicity":"1"}}]}}},"4":{"id":4,"pos_x":40,"pos_y":380,"data":{"type":"standard","name":"Member","attributes":[{"visibility":"private","name":"memberId","type":"int"},{"visibility":"private","name":"name","type":"String"}],"methods":[{"visibility":"public","name":"canBorrow","returnType":"boolean","parameters":[]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"1","output":"input_2","data":{"connectionType":"aggregation","sourceMultiplicity":"0..*","targetMultiplicity":"1"}}]},"output_2":{"connections":[{"node":"5","output":"input_1","data":{"connectionType":"association","relationName":"borrows","sourceMultiplicity":"1","targetMultiplicity":"0..*"}}]}}},"5":{"id":5,"pos_x":420,"pos_y":380,"data":{"type":"standard","name":"Loan","attributes":[{"visibility":"private","name":"startDate","type":"Date"},{"visibility":"private","name":"dueDate","type":"Date"},{"visibility":"private","name":"returned","type":"boolean"}],"methods":[{"visibility":"public","name":"extend","returnType":"void","parameters":[{"name":"days","type":"int"}]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"3","output":"input_1","data":{"connectionType":"association","sourceMultiplicity":"0..*","targetMultiplicity":"1"}}]}}},"6":{"id":6,"pos_x":800,"pos_y":380,"data":{"type":"enum","name":"CopyStatus","attributes":[],"methods":[],"enumValues":["AVAILABLE","ON_LOAN","RESERVED"]}}}}}},"objectDiagramData":{"drawflow":{"Home":{"data":{"1":{"id":1,"pos_x":40,"pos_y":40,"data":{"type":"object","name":"Library","objectName":"cityLibrary","attributes":[{"name":"name","type":"\"City Library\""}],"methods":[],"enumValues":[]}},"2":{"id":2,"pos_x":420,"pos_y":40,"data":{"type":"object","name":"Book","objectName":"alice","attributes":[{"name":"isbn","type":"\"978-0-00-000000-2\""},{"name":"title","type":"\"Alice's Adventures in Wonderland\""},{"name":"author","type":"\"Lewis Carroll\""}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"1","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"3":{"id":3,"pos_x":800,"pos_y":180,"data":{"type":"object","name":"BookCopy","objectName":"copy1042","attributes":[{"name":"inventoryNo","type":"1042"},{"name":"status","type":"ON_LOAN"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"4":{"id":4,"pos_x":800,"pos_y":40,"data":{"type":"object","name":"BookCopy","objectName":"copy1043","attributes":[{"name":"inventoryNo","type":"1043"},{"name":"status","type":"AVAILABLE"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_2","data":{"connectionType":"association-undirected"}}]}}},"5":{"id":5,"pos_x":40,"pos_y":380,"data":{"type":"object","name":"Member","objectName":"tom","attributes":[{"name":"memberId","type":"17"},{"name":"name","type":"\"Tom Becker\""}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"1","output":"input_2","data":{"connectionType":"association-undirected"}}]},"output_2":{"connections":[{"node":"6","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"6":{"id":6,"pos_x":420,"pos_y":380,"data":{"type":"object","name":"Loan","objectName":"loan1","attributes":[{"name":"startDate","type":"2026-10-01"},{"name":"dueDate","type":"2026-10-29"},{"name":"returned","type":"false"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"3","output":"input_1","data":{"connectionType":"association-undirected"}}]}}}}}}},"sequenceModelData":{"lifelines":[{"id":"ll-member","name":"tom","className":"Member","icon":"user","y":40,"length":640},{"id":"ll-terminal","name":"terminal","className":"Terminal","icon":"device-desktop","y":40,"length":640,"activations":[{"id":"ll-terminal-act1","y":150,"length":400}]},{"id":"ll-loan","name":"loan2","className":"Loan","y":300,"length":380},{"id":"ll-copy","name":"copy1043","className":"BookCopy","y":40,"length":640,"activations":[{"id":"ll-copy-act1","y":200,"length":40},{"id":"ll-copy-act2","y":400,"length":40}]}],"messages":[{"id":"msg-1","type":"sync","sourceId":"ll-member","targetId":"ll-terminal","y":150,"name":"borrow(1043)"},{"id":"msg-2","type":"sync","sourceId":"ll-terminal","targetId":"ll-copy","y":200,"name":"isAvailable()","assignment":"available"},{"id":"msg-3","type":"reply","sourceId":"ll-copy","targetId":"ll-terminal","y":240,"name":"available"},{"id":"msg-4","type":"create","sourceId":"ll-terminal","targetId":"ll-loan","y":300,"name":"\u003c\u003ccreate>>"},{"id":"msg-5","type":"sync","sourceId":"ll-terminal","targetId":"ll-copy","y":400,"name":"setStatus(ON_LOAN)"},{"id":"msg-6","type":"reply","sourceId":"ll-terminal","targetId":"ll-member","y":460,"name":"loan2.dueDate"},{"id":"msg-7","type":"reply","sourceId":"ll-terminal","targetId":"ll-member","y":530,"name":"\"not available\""}],"fragments":[{"id":"frag-alt","type":"alt","startLifelineId":"ll-member","endLifelineId":"ll-copy","y":260,"operands":[{"id":"op-available","guard":"[available]","height":230},{"id":"op-else","guard":"[else]","height":70}]}]}}</script></webwriter-uml-diagram>
```

</details>

<details>
<summary>Online Shop: <code>&lt;webwriter-uml-diagram&gt;</code></summary>

```html
<webwriter-uml-diagram diagram-type="class-diagram"><script type="application/json" slot="data">{"classDiagramData":{"drawflow":{"Home":{"data":{"1":{"id":1,"pos_x":40,"pos_y":40,"data":{"type":"standard","name":"Customer","attributes":[{"visibility":"private","name":"customerId","type":"int"},{"visibility":"private","name":"name","type":"String"},{"visibility":"private","name":"email","type":"String"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_1","data":{"connectionType":"association","relationName":"places","sourceMultiplicity":"1","targetMultiplicity":"0..*"}}]}}},"2":{"id":2,"pos_x":400,"pos_y":40,"data":{"type":"standard","name":"Order","attributes":[{"visibility":"private","name":"orderNo","type":"int"},{"visibility":"private","name":"date","type":"Date"},{"visibility":"private","name":"status","type":"OrderStatus"}],"methods":[{"visibility":"public","name":"addItem","returnType":"void","parameters":[{"name":"product","type":"Product"},{"name":"quantity","type":"int"}]},{"visibility":"public","name":"getTotal","returnType":"double","parameters":[]},{"visibility":"public","name":"setStatus","returnType":"void","parameters":[{"name":"status","type":"OrderStatus"}]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"6","output":"input_1","data":{"connectionType":"association","sourceMultiplicity":"1","targetMultiplicity":"0..1"}}]}}},"3":{"id":3,"pos_x":400,"pos_y":470,"data":{"type":"standard","name":"OrderItem","attributes":[{"visibility":"private","name":"quantity","type":"int"}],"methods":[{"visibility":"public","name":"getSubtotal","returnType":"double","parameters":[]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_2","data":{"connectionType":"composition","sourceMultiplicity":"1..*","targetMultiplicity":"1"}}]},"output_2":{"connections":[{"node":"4","output":"input_1","data":{"connectionType":"association","sourceMultiplicity":"0..*","targetMultiplicity":"1"}}]}}},"4":{"id":4,"pos_x":40,"pos_y":470,"data":{"type":"standard","name":"Product","attributes":[{"visibility":"private","name":"sku","type":"String"},{"visibility":"private","name":"name","type":"String"},{"visibility":"private","name":"price","type":"double"}],"methods":[],"enumValues":[]}},"5":{"id":5,"pos_x":40,"pos_y":230,"data":{"type":"enum","name":"OrderStatus","attributes":[],"methods":[],"enumValues":["NEW","PAID","SHIPPED","CANCELLED"]}},"6":{"id":6,"pos_x":860,"pos_y":40,"data":{"type":"abstract","name":"Payment","attributes":[{"visibility":"protected","name":"amount","type":"double"}],"methods":[{"visibility":"public","name":"pay","returnType":"boolean","parameters":[{"name":"amount","type":"double"}]}],"enumValues":[]}},"7":{"id":7,"pos_x":720,"pos_y":330,"data":{"type":"standard","name":"CreditCardPayment","attributes":[{"visibility":"private","name":"cardNumber","type":"String"}],"methods":[{"visibility":"public","name":"pay","returnType":"boolean","parameters":[{"name":"amount","type":"double"}]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"6","output":"input_2","data":{"connectionType":"inheritance"}}]}}},"8":{"id":8,"pos_x":990,"pos_y":330,"data":{"type":"standard","name":"BankTransferPayment","attributes":[{"visibility":"private","name":"iban","type":"String"}],"methods":[{"visibility":"public","name":"pay","returnType":"boolean","parameters":[{"name":"amount","type":"double"}]}],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"6","output":"input_3","data":{"connectionType":"inheritance"}}]}}}}}}},"objectDiagramData":{"drawflow":{"Home":{"data":{"1":{"id":1,"pos_x":40,"pos_y":40,"data":{"type":"object","name":"Customer","objectName":"lena","attributes":[{"name":"customerId","type":"311"},{"name":"name","type":"\"Lena Wolf\""},{"name":"email","type":"\"lena@example.org\""}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"2":{"id":2,"pos_x":440,"pos_y":40,"data":{"type":"object","name":"Order","objectName":"order4711","attributes":[{"name":"orderNo","type":"4711"},{"name":"date","type":"2026-10-10"},{"name":"status","type":"PAID"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"5","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"3":{"id":3,"pos_x":440,"pos_y":330,"data":{"type":"object","name":"OrderItem","objectName":"item1","attributes":[{"name":"quantity","type":"2"}],"methods":[],"enumValues":[]},"outputs":{"output_1":{"connections":[{"node":"2","output":"input_2","data":{"connectionType":"association-undirected"}}]},"output_2":{"connections":[{"node":"4","output":"input_1","data":{"connectionType":"association-undirected"}}]}}},"4":{"id":4,"pos_x":440,"pos_y":520,"data":{"type":"object","name":"Product","objectName":"cable","attributes":[{"name":"sku","type":"\"CBL-100\""},{"name":"name","type":"\"Charging Cable\""},{"name":"price","type":"9.99"}],"methods":[],"enumValues":[]}},"5":{"id":5,"pos_x":860,"pos_y":40,"data":{"type":"object","name":"BankTransferPayment","objectName":"payment1","attributes":[{"name":"amount","type":"19.98"},{"name":"iban","type":"\"DE00 1234 5678 9012 3456 78\""}],"methods":[],"enumValues":[]}}}}}},"sequenceModelData":{"lifelines":[{"id":"ll-customer","name":"lena","className":"Customer","icon":"user","y":40,"length":800},{"id":"ll-shop","name":"shop","className":"WebShop","icon":"world","y":40,"length":800,"activations":[{"id":"ll-shop-act1","y":150,"length":620}]},{"id":"ll-order","name":"order4711","className":"Order","y":190,"length":650,"activations":[{"id":"ll-order-act1","y":370,"length":40},{"id":"ll-order-act2","y":450,"length":40},{"id":"ll-order-act3","y":630,"length":40}]},{"id":"ll-payment","name":"payment1","className":"Payment","icon":"credit-card","y":40,"length":800,"activations":[{"id":"ll-payment-act1","y":520,"length":40}]}],"messages":[{"id":"msg-1","type":"sync","sourceId":"ll-customer","targetId":"ll-shop","y":150,"name":"checkout()"},{"id":"msg-2","type":"create","sourceId":"ll-shop","targetId":"ll-order","y":190,"name":"\u003c\u003ccreate>>"},{"id":"msg-3","type":"sync","sourceId":"ll-shop","targetId":"ll-order","y":370,"name":"addItem(product, quantity)"},{"id":"msg-4","type":"sync","sourceId":"ll-shop","targetId":"ll-order","y":450,"name":"getTotal()","assignment":"total"},{"id":"msg-5","type":"reply","sourceId":"ll-order","targetId":"ll-shop","y":490,"name":"total"},{"id":"msg-6","type":"sync","sourceId":"ll-shop","targetId":"ll-payment","y":520,"name":"pay(total)","assignment":"success"},{"id":"msg-7","type":"reply","sourceId":"ll-payment","targetId":"ll-shop","y":560,"name":"success"},{"id":"msg-8","type":"sync","sourceId":"ll-shop","targetId":"ll-order","y":630,"name":"setStatus(PAID)"},{"id":"msg-9","type":"reply","sourceId":"ll-shop","targetId":"ll-customer","y":690,"name":"confirmation"},{"id":"msg-10","type":"reply","sourceId":"ll-shop","targetId":"ll-customer","y":750,"name":"\"payment failed\""}],"fragments":[{"id":"frag-loop","type":"loop","startLifelineId":"ll-shop","endLifelineId":"ll-order","y":290,"operands":[{"id":"op-items","guard":"[for each item in cart]","height":130}]},{"id":"frag-alt","type":"alt","startLifelineId":"ll-customer","endLifelineId":"ll-payment","y":590,"operands":[{"id":"op-success","guard":"[success]","height":130},{"id":"op-failed","guard":"[else]","height":70}]}]}}</script></webwriter-uml-diagram>
```

</details>

## Snippets
Examples and templates that WebWriter inserts as they are: Library Loan (`@webwriter/uml-diagram/snippets/library-loan.html`), Online Shop (`@webwriter/uml-diagram/snippets/online-shop-checkout.html`).

*Attributes configure a widget in HTML; properties, methods and events are its JavaScript API. Editing config describes how [WebWriter](https://webwriter.app) treats the widget.*
<!-- webwriter:reference:end -->

---
*Generated with @webwriter/build@1.16.0*
