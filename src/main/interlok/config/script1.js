value = message.getMetadataValue('MyMetadataKey');
message.setContent(value.split("").reverse().join(""), "utf-8");
