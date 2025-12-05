const { Web3 } = require('web3');
const fs = require('fs');
const path = require('path');

class ContractService {
  constructor() {
    this.web3 = null;
    this.contract = null;
    this.contractAddress = process.env.CONTRACT_ADDRESS;
    this.initialize();
  }

  initialize() {
    try {
      // Initialize Web3 with RPC URL
      const rpcUrl = process.env.RPC_URL || 'http://127.0.0.1:8545';
      this.web3 = new Web3(rpcUrl);

      // Load contract ABI
      const contractPath = path.join(__dirname, '../../truffle/build/contracts/BookLending.json');
      const contractJson = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
      const abi = contractJson.abi;

      // Initialize contract instance
      if (this.contractAddress) {
        this.contract = new this.web3.eth.Contract(abi, this.contractAddress);
        console.log('Contract service initialized successfully');
        console.log('Contract Address:', this.contractAddress);
      } else {
        console.warn('Warning: CONTRACT_ADDRESS not set in environment variables');
      }
    } catch (error) {
      console.error('Error initializing contract service:', error.message);
      throw error;
    }
  }

  /**
   * Get leaderboard (top lenders)
   * @param {number} limit - Maximum number of results to return
   * @returns {Promise<Object>} Leaderboard data
   */
  async getLeaderboard(limit = 10) {
    try {
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }

      const result = await this.contract.methods.getTopLenders(limit).call();

      // Format the response
      const leaderboard = [];
      for (let i = 0; i < result.addresses.length; i++) {
        leaderboard.push({
          rank: i + 1,
          address: result.addresses[i],
          username: result.usernames[i] || 'Anonymous',
          booksLent: result.booksLent[i].toString()
        });
      }

      return {
        success: true,
        data: leaderboard,
        total: leaderboard.length
      };
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      throw error;
    }
  }

  /**
   * Get top borrowers leaderboard
   * @param {number} limit - Maximum number of results to return
   * @returns {Promise<Object>} Leaderboard data
   */
  async getTopBorrowers(limit = 10) {
    try {
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }

      const result = await this.contract.methods.getTopBorrowers(limit).call();

      // Format the response
      const leaderboard = [];
      for (let i = 0; i < result.addresses.length; i++) {
        leaderboard.push({
          rank: i + 1,
          address: result.addresses[i],
          username: result.usernames[i] || 'Anonymous',
          booksBorrowed: result.booksBorrowed[i].toString()
        });
      }

      return {
        success: true,
        data: leaderboard,
        total: leaderboard.length
      };
    } catch (error) {
      console.error('Error getting top borrowers:', error);
      throw error;
    }
  }

  /**
   * Get total number of books
   * @returns {Promise<Object>} Total books count
   */
  async getTotalBooks() {
    try {
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }

      const totalBooks = await this.contract.methods.getTotalBooks().call();

      return {
        success: true,
        data: {
          totalBooks: totalBooks.toString()
        }
      };
    } catch (error) {
      console.error('Error getting total books:', error);
      throw error;
    }
  }

  /**
   * Get total number of loans
   * @returns {Promise<Object>} Total loans count
   */
  async getTotalLoans() {
    try {
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }

      const totalLoans = await this.contract.methods.getTotalLoans().call();

      return {
        success: true,
        data: {
          totalLoans: totalLoans.toString()
        }
      };
    } catch (error) {
      console.error('Error getting total loans:', error);
      throw error;
    }
  }

  /**
   * Get statistics (total books and loans combined)
   * @returns {Promise<Object>} Statistics data
   */
  async getStatistics() {
    try {
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }

      const [totalBooks, totalLoans] = await Promise.all([
        this.contract.methods.getTotalBooks().call(),
        this.contract.methods.getTotalLoans().call()
      ]);

      return {
        success: true,
        data: {
          totalBooks: totalBooks.toString(),
          totalLoans: totalLoans.toString()
        }
      };
    } catch (error) {
      console.error('Error getting statistics:', error);
      throw error;
    }
  }

  /**
   * Check if service is ready
   * @returns {boolean} True if contract is initialized
   */
  isReady() {
    return this.contract !== null;
  }
}

// Export singleton instance
module.exports = new ContractService();
