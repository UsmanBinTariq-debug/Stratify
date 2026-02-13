const Strategy = require('../models/Strategy');
const axios = require("axios");
exports.parsedStrategy = async (req, res) => {
  try {
    const { language_input } = req.body;
    console.log("Received language_input:", language_input);

    if (!language_input) {
      return res.status(400).json({ error: "language_input is required" });
    }

    // 1️⃣ FIRST CALL — parse-strategy
    const parseResponse = await axios.post(
      "http://127.0.0.1:8001/parse-strategy",
      { language_input }
    );

    const parsed = parseResponse.data;
    console.log("Parse Strategy Response:", parsed);

    // 2️⃣ CHECK IF INPUT WAS MALICIOUS / NON-TRADING
    if (parsed.description === "Non-trading input rejected") {
      return res.status(400).json({
        message: "Invalid or malicious input detected",
        python_response: parsed
      });
    }

    // 3️⃣ EXTRACT VALUES FOR VALIDATION
    const {
      generated_rules,
      initial_capital,
      meta
    } = parsed;

    const validatePayload = {
      strategy_id: "strat_123", // or generate dynamically
      generated_rules: {
        pair: generated_rules.pair,
        indicator: generated_rules.indicator,
        buy: generated_rules.buy,
        sell: generated_rules.sell,
        stop_loss: generated_rules.stop_loss,
        take_profit: generated_rules.take_profit
      },
      symbol: meta?.symbols?.[0] || generated_rules.pair,
      timeframe: meta?.timeframe || "1h",  // default if missing
      initial_capital: initial_capital || 100
    };

    console.log("Sending to validate-strategy:", validatePayload);

    // 4️⃣ SECOND CALL — validate-strategy
    const validateResponse = await axios.post(
      "http://127.0.0.1:8001/validate-strategy",
      validatePayload
    );

    console.log("Validate Strategy Response:", validateResponse.data);

    // 5️⃣ RETURN FINAL RESULT
    return res.status(200).json({
      message: "Success",
      parsed_strategy: parsed,
      validated_strategy: validateResponse.data
    });

  } catch (error) {
    console.error("Error communicating with Python API:", error.message);

    return res.status(500).json({
      error: "Failed to process strategy",
      details: error.message
    });
  }
};

exports.createStrategy = async (req, res) => {
  try {
    const {
      owner_id,
      name,
      description,
      language_input,
      generated_rules,
      code_blob,
      initial_capital,
      engine_type,
      visibility
    } = req.body;

    if (!owner_id || !name || !language_input || !code_blob) {
      return res.status(400).json({ error: "Missing required fields." });
    }
    const strategy = new Strategy({
      owner_id,
      name,
      description,
      language_input,
      generated_rules,
      code_blob,
      initial_capital,
      engine_type,
      visibility
    });

    await strategy.save();

    res.status(201).json({ message: "Strategy created successfully", strategy });

  } catch (error) {
    console.error("Error creating strategy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.getAllStrategies = async (req, res) => {
  try {
    const strategies = await Strategy.find();

    if (!strategies.length) {
      return res.status(404).json({ message: "No strategies found" });
    }

    res.status(200).json(strategies);

  } catch (error) {
    console.error("Error fetching strategies:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.getStrategiesByUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    const strategies = await Strategy.find({ owner_id: user_id });

    res.status(200).json(strategies);

  } catch (error) {
    console.error("Error fetching user strategies:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.getStrategyById = async (req, res) => {
  try {
    const { strategy_id } = req.params;

    const strategy = await Strategy.findById(strategy_id);

    if (!strategy) {
      return res.status(404).json({ message: "Strategy not found" });
    }

    res.status(200).json(strategy);

  } catch (error) {
    console.error("Error fetching strategy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.updateStrategy = async (req, res) => {
  try {
    const { strategy_id } = req.params;
    const updates = req.body;

    updates.updated_at = Date.now(); // manually update timestamp

    const strategy = await Strategy.findByIdAndUpdate(strategy_id, updates, {
      new: true,
      runValidators: true
    });

    if (!strategy) {
      return res.status(404).json({ message: "Strategy not found" });
    }

    res.status(200).json({ message: "Strategy updated", strategy });

  } catch (error) {
    console.error("Error updating strategy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.deleteStrategy = async (req, res) => {
  try {
    const { strategy_id } = req.params;

    const strategy = await Strategy.findByIdAndDelete(strategy_id);

    if (!strategy) {
      return res.status(404).json({ message: "Strategy not found" });
    }

    res.status(200).json({ message: "Strategy deleted successfully" });

  } catch (error) {
    console.error("Error deleting strategy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
