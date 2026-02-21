import Array "mo:core/Array";
import List "mo:core/List";
import Order "mo:core/Order";
import RT "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";

actor {
  // Types
  type Message = {
    role : Text;
    content : Text;
    timestamp : Int;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      Int.compare(message1.timestamp, message2.timestamp);
    };
  };

  type ConversationHistory = {
    messages : [Message];
    systemPrompt : Text;
  };

  // JARVIS system prompt definition
  let systemPrompt : Text = "You are JARVIS. Loyal, efficient, with dry British wit and a professional tone.";

  // Conversation history state
  let conversationHistory = List.empty<Message>();

  // Get current timestamp in microseconds
  public shared ({ caller }) func nowMicros() : async Int {
    Time.now();
  };

  // Add message to history
  func addMessage(role : Text, content : Text) : async Message {
    let message : Message = {
      role;
      content;
      timestamp = await nowMicros();
    };

    conversationHistory.add(message);
    message;
  };

  // Keep last 10 pairs of messages plus system prompt
  func trimHistory() {
    let messages = conversationHistory.toArray();
    let messageCount = messages.size();

    if (messageCount > 20) {
      conversationHistory.clear();
      let start = if (messageCount - 20 < 0) { 0 } else { messageCount - 20 };
      let trimmedMessages = messages.sliceToArray(start, messageCount);
      for (msg in trimmedMessages.values()) {
        conversationHistory.add(msg);
      };
    };
  };

  // Public methods
  public shared ({ caller }) func createMessage(role : Text, content : Text) : async Message {
    let message = await addMessage(role, content);
    if (role == "user") {
      trimHistory();
    };
    message;
  };

  public query ({ caller }) func getConversationHistory() : async ConversationHistory {
    {
      messages = conversationHistory.toArray().sort();
      systemPrompt;
    };
  };

  public query ({ caller }) func getLastMessage(role : Text) : async Message {
    switch (conversationHistory.values().find(func(msg) { msg.role == role })) {
      case (null) { RT.trap("No message found for role: " # role) };
      case (?message) { message };
    };
  };

  public shared ({ caller }) func clearConversation() : async () {
    conversationHistory.clear();
  };

  public query ({ caller }) func getSystemPrompt() : async Text {
    systemPrompt;
  };
};
