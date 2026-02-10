-- CreateTable
CREATE TABLE "analyses" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "property_data" JSONB NOT NULL,
    "yield_calculations" JSONB NOT NULL,
    "risk_assessment" JSONB NOT NULL,
    "calculator_inputs" JSONB NOT NULL,
    "verdict" TEXT NOT NULL,
    "verdict_reason" TEXT NOT NULL,
    "share_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "analyses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "analyses_share_id_key" ON "analyses"("share_id");

-- CreateIndex
CREATE INDEX "analyses_address_idx" ON "analyses"("address");
